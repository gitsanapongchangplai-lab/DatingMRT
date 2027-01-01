import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import {
  collection,
  deleteDoc,
  doc,
  limit,
  onSnapshot,
  query,
  serverTimestamp,
  setDoc,
  updateDoc,
  where,
  writeBatch
} from 'firebase/firestore';
import { useFirebase } from '../components/FirebaseProvider';
import { BLUEPRINT_LIMITS, db, handleFirestoreError, OperationType } from '../lib/firebase';
import { DateTimeSlot, EnrichedPlaceItem, SavedDatePlanItem } from '../types/dateGuide';

const PLAN_STORAGE_KEY = 'mrt_cozy_date_plan_v3';
const LEGACY_KEYS = ['mrt_cozy_date_favorites_v2', 'silom_cafe_date_favorites_v1'];

function inferDefaultSlot(place?: EnrichedPlaceItem): DateTimeSlot {
  if (!place) return 'unassigned';
  if (place.tags.includes('lights')) return 'evening';
  if (place.kind === 'stroll') return 'afternoon';
  if (place.hours.includes('07:') || place.hours.includes('08:')) return 'morning';
  return 'afternoon';
}

function loadLocalPlan(): SavedDatePlanItem[] {
  try {
    const raw = localStorage.getItem(PLAN_STORAGE_KEY);
    if (raw) {
      const parsed = JSON.parse(raw);
      if (Array.isArray(parsed)) {
        return parsed.filter(
          (item): item is SavedDatePlanItem =>
            Boolean(
              item &&
                typeof item.placeId === 'string' &&
                BLUEPRINT_LIMITS.idPattern.test(item.placeId)
            )
        );
      }
    }

    for (const legacyKey of LEGACY_KEYS) {
      const legacyRaw = localStorage.getItem(legacyKey);
      if (!legacyRaw) continue;
      const legacyIds = JSON.parse(legacyRaw);
      if (Array.isArray(legacyIds)) {
        return legacyIds
          .filter(
            (id): id is string => typeof id === 'string' && BLUEPRINT_LIMITS.idPattern.test(id)
          )
          .map((placeId, idx) => ({
            placeId,
            timeSlot: 'afternoon' as DateTimeSlot,
            order: idx,
            note: ''
          }));
      }
    }
  } catch {
    // Ignore storage errors in sandboxed iframes
  }
  return [];
}

function normalizeOrders(items: SavedDatePlanItem[]): SavedDatePlanItem[] {
  const countsBySlot: Record<DateTimeSlot, number> = {
    morning: 0,
    afternoon: 0,
    evening: 0,
    unassigned: 0
  };

  return items.map((item) => {
    const nextOrder = countsBySlot[item.timeSlot];
    countsBySlot[item.timeSlot] += 1;
    return { ...item, order: nextOrder };
  });
}

function sanitizeNote(note: string): string {
  return note.slice(0, BLUEPRINT_LIMITS.noteMaxLength);
}

export function useDatePlan(placeLookup: Map<string, EnrichedPlaceItem>) {
  const { user, authReady, profileReady } = useFirebase();
  const [entries, setEntries] = useState<SavedDatePlanItem[]>(() => loadLocalPlan());
  const [isCloudSynced, setIsCloudSynced] = useState(false);

  const migratedUidRef = useRef<string | null>(null);
  const noteTimersRef = useRef<Map<string, number>>(new Map());
  const entriesRef = useRef<SavedDatePlanItem[]>(entries);
  entriesRef.current = entries;

  const uid = user && user.emailVerified ? user.uid : null;
  const canSyncCloud = Boolean(authReady && profileReady && uid);

  // Persist local cache whenever entries change
  useEffect(() => {
    try {
      localStorage.setItem(PLAN_STORAGE_KEY, JSON.stringify(entries));
    } catch {
      // Ignore storage restrictions
    }
  }, [entries]);

  // Clear pending note timers on unmount
  useEffect(() => {
    const timers = noteTimersRef.current;
    return () => {
      timers.forEach((timerId) => window.clearTimeout(timerId));
      timers.clear();
    };
  }, []);

  // Subscribe to private Firestore datePlanItems when authenticated and parent profile is ready
  useEffect(() => {
    if (!canSyncCloud || !uid) {
      setIsCloudSynced(false);
      return;
    }

    const colPath = `users/${uid}/datePlanItems`;
    const planQuery = query(
      collection(db, 'users', uid, 'datePlanItems'),
      where('userId', '==', uid),
      limit(100)
    );

    const unsubscribe = onSnapshot(
      planQuery,
      (snapshot) => {
        const cloudItems: SavedDatePlanItem[] = [];
        snapshot.forEach((docSnap) => {
          const data = docSnap.data();
          const slot: DateTimeSlot =
            data.timeSlot === 'morning' ||
            data.timeSlot === 'afternoon' ||
            data.timeSlot === 'evening' ||
            data.timeSlot === 'unassigned'
              ? data.timeSlot
              : 'unassigned';

          cloudItems.push({
            placeId: docSnap.id,
            timeSlot: slot,
            order: typeof data.order === 'number' ? data.order : 0,
            note: typeof data.note === 'string' ? data.note : ''
          });
        });

        setIsCloudSynced(true);

        // One-time merge of local items into cloud on first sign-in for this session
        if (migratedUidRef.current !== uid) {
          migratedUidRef.current = uid;
          const cloudIds = new Set(cloudItems.map((c) => c.placeId));
          const localOnly = loadLocalPlan().filter(
            (item) => !cloudIds.has(item.placeId) && BLUEPRINT_LIMITS.idPattern.test(item.placeId)
          );

          if (localOnly.length > 0) {
            const batch = writeBatch(db);
            localOnly.slice(0, 40).forEach((item) => {
              const ref = doc(db, 'users', uid, 'datePlanItems', item.placeId);
              batch.set(ref, {
                userId: uid,
                placeId: item.placeId,
                timeSlot: item.timeSlot,
                order: Math.min(500, Math.max(0, Math.round(item.order))),
                note: sanitizeNote(item.note),
                createdAt: serverTimestamp(),
                updatedAt: serverTimestamp()
              });
            });
            batch.commit().catch((err) => {
              try {
                handleFirestoreError(err, OperationType.WRITE, colPath);
              } catch {
                // Logged for diagnostics
              }
            });
            setEntries(normalizeOrders([...cloudItems, ...localOnly]));
            return;
          }
        }

        setEntries(cloudItems);
      },
      (error) => {
        setIsCloudSynced(false);
        try {
          handleFirestoreError(error, OperationType.LIST, colPath);
        } catch {
          // Structured error logged
        }
      }
    );

    return () => unsubscribe();
  }, [canSyncCloud, uid]);

  const favoriteIds = useMemo(() => new Set(entries.map((item) => item.placeId)), [entries]);

  const notesByPlaceId = useMemo(() => {
    const map = new Map<string, string>();
    entries.forEach((item) => {
      map.set(item.placeId, item.note);
    });
    return map;
  }, [entries]);

  const toggleFavorite = useCallback(
    (placeId: string): boolean => {
      const exists = entriesRef.current.some((item) => item.placeId === placeId);

      if (exists) {
        setEntries((prev) => normalizeOrders(prev.filter((item) => item.placeId !== placeId)));
        if (canSyncCloud && uid) {
          const path = `users/${uid}/datePlanItems/${placeId}`;
          deleteDoc(doc(db, 'users', uid, 'datePlanItems', placeId)).catch((err) => {
            try {
              handleFirestoreError(err, OperationType.DELETE, path);
            } catch {
              // Logged
            }
          });
        }
        return false;
      }

      const place = placeLookup.get(placeId);
      const slot = inferDefaultSlot(place);
      const nextOrder = entriesRef.current.filter((item) => item.timeSlot === slot).length;
      const newItem: SavedDatePlanItem = {
        placeId,
        timeSlot: slot,
        order: nextOrder,
        note: ''
      };

      setEntries((prev) => [...prev, newItem]);

      if (canSyncCloud && uid && BLUEPRINT_LIMITS.idPattern.test(placeId)) {
        const path = `users/${uid}/datePlanItems/${placeId}`;
        setDoc(doc(db, 'users', uid, 'datePlanItems', placeId), {
          userId: uid,
          placeId,
          timeSlot: slot,
          order: Math.min(500, Math.max(0, nextOrder)),
          note: '',
          createdAt: serverTimestamp(),
          updatedAt: serverTimestamp()
        }).catch((err) => {
          try {
            handleFirestoreError(err, OperationType.CREATE, path);
          } catch {
            // Logged
          }
        });
      }

      return true;
    },
    [canSyncCloud, placeLookup, uid]
  );

  const removeItem = useCallback(
    (placeId: string) => {
      setEntries((prev) => normalizeOrders(prev.filter((item) => item.placeId !== placeId)));
      if (canSyncCloud && uid) {
        const path = `users/${uid}/datePlanItems/${placeId}`;
        deleteDoc(doc(db, 'users', uid, 'datePlanItems', placeId)).catch((err) => {
          try {
            handleFirestoreError(err, OperationType.DELETE, path);
          } catch {
            // Logged
          }
        });
      }
    },
    [canSyncCloud, uid]
  );

  const updateSlot = useCallback(
    (placeId: string, timeSlot: DateTimeSlot) => {
      const target = entriesRef.current.find((item) => item.placeId === placeId);
      if (!target || target.timeSlot === timeSlot) return;

      const others = entriesRef.current.filter((item) => item.placeId !== placeId);
      const nextOrder = others.filter((item) => item.timeSlot === timeSlot).length;

      setEntries((prev) => {
        const cur = prev.find((item) => item.placeId === placeId);
        if (!cur || cur.timeSlot === timeSlot) return prev;
        const rest = prev.filter((item) => item.placeId !== placeId);
        const maxOrder = rest.filter((item) => item.timeSlot === timeSlot).length;
        return normalizeOrders([...rest, { ...cur, timeSlot, order: maxOrder }]);
      });

      if (canSyncCloud && uid) {
        const path = `users/${uid}/datePlanItems/${placeId}`;
        updateDoc(doc(db, 'users', uid, 'datePlanItems', placeId), {
          timeSlot,
          order: Math.min(500, Math.max(0, nextOrder)),
          updatedAt: serverTimestamp()
        }).catch((err) => {
          try {
            handleFirestoreError(err, OperationType.UPDATE, path);
          } catch {
            // Logged
          }
        });
      }
    },
    [canSyncCloud, uid]
  );

  const moveItem = useCallback(
    (placeId: string, direction: 'up' | 'down') => {
      const current = entriesRef.current;
      const target = current.find((item) => item.placeId === placeId);
      if (!target) return;

      const sameSlot = current
        .filter((item) => item.timeSlot === target.timeSlot)
        .sort((a, b) => a.order - b.order);

      const index = sameSlot.findIndex((item) => item.placeId === placeId);
      const swapIndex = direction === 'up' ? index - 1 : index + 1;
      if (index < 0 || swapIndex < 0 || swapIndex >= sameSlot.length) return;

      const reordered = [...sameSlot];
      [reordered[index], reordered[swapIndex]] = [reordered[swapIndex], reordered[index]];
      const updatedSlotItems = reordered.map((item, idx) => ({ ...item, order: idx }));
      const otherSlotItems = current.filter((item) => item.timeSlot !== target.timeSlot);
      setEntries([...otherSlotItems, ...updatedSlotItems]);

      if (canSyncCloud && uid) {
        const colPath = `users/${uid}/datePlanItems`;
        const batch = writeBatch(db);
        updatedSlotItems.forEach((item) => {
          batch.update(doc(db, 'users', uid, 'datePlanItems', item.placeId), {
            order: item.order,
            updatedAt: serverTimestamp()
          });
        });
        batch.commit().catch((err) => {
          try {
            handleFirestoreError(err, OperationType.UPDATE, colPath);
          } catch {
            // Logged
          }
        });
      }
    },
    [canSyncCloud, uid]
  );

  const updateNote = useCallback(
    (placeId: string, rawNote: string) => {
      const note = sanitizeNote(rawNote);
      setEntries((prev) =>
        prev.map((item) => (item.placeId === placeId ? { ...item, note } : item))
      );

      if (!canSyncCloud || !uid) return;

      // Debounce note persistence (>= 1.2s) to protect Firestore write quota
      const prevTimer = noteTimersRef.current.get(placeId);
      if (prevTimer) {
        window.clearTimeout(prevTimer);
      }

      const timerId = window.setTimeout(() => {
        noteTimersRef.current.delete(placeId);
        const path = `users/${uid}/datePlanItems/${placeId}`;
        updateDoc(doc(db, 'users', uid, 'datePlanItems', placeId), {
          note,
          updatedAt: serverTimestamp()
        }).catch((err) => {
          try {
            handleFirestoreError(err, OperationType.UPDATE, path);
          } catch {
            // Logged
          }
        });
      }, 1200);

      noteTimersRef.current.set(placeId, timerId);
    },
    [canSyncCloud, uid]
  );

  const clearAll = useCallback(() => {
    const snapshotItems = [...entriesRef.current];
    setEntries([]);

    if (canSyncCloud && uid && snapshotItems.length > 0) {
      const colPath = `users/${uid}/datePlanItems`;
      const batch = writeBatch(db);
      snapshotItems.forEach((item) => {
        batch.delete(doc(db, 'users', uid, 'datePlanItems', item.placeId));
      });
      batch.commit().catch((err) => {
        try {
          handleFirestoreError(err, OperationType.DELETE, colPath);
        } catch {
          // Logged
        }
      });
    }
  }, [canSyncCloud, uid]);

  return {
    entries,
    favoriteIds,
    notesByPlaceId,
    isCloudSynced,
    toggleFavorite,
    removeItem,
    updateSlot,
    moveItem,
    updateNote,
    clearAll
  };
}
