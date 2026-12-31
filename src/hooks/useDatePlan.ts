import { useCallback, useEffect, useMemo, useState } from 'react';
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

function loadInitialPlan(placeLookup: Map<string, EnrichedPlaceItem>): SavedDatePlanItem[] {
  try {
    const raw = localStorage.getItem(PLAN_STORAGE_KEY);
    if (raw) {
      const parsed = JSON.parse(raw);
      if (Array.isArray(parsed)) {
        return parsed.filter(
          (item): item is SavedDatePlanItem =>
            Boolean(item && typeof item.placeId === 'string' && placeLookup.has(item.placeId))
        );
      }
    }

    // Migrate legacy favorite ID arrays if present
    for (const legacyKey of LEGACY_KEYS) {
      const legacyRaw = localStorage.getItem(legacyKey);
      if (!legacyRaw) continue;
      const legacyIds = JSON.parse(legacyRaw);
      if (Array.isArray(legacyIds)) {
        return legacyIds
          .filter((id): id is string => typeof id === 'string' && placeLookup.has(id))
          .map((placeId, idx) => ({
            placeId,
            timeSlot: inferDefaultSlot(placeLookup.get(placeId)),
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

export function useDatePlan(placeLookup: Map<string, EnrichedPlaceItem>) {
  const [entries, setEntries] = useState<SavedDatePlanItem[]>(() => loadInitialPlan(placeLookup));

  useEffect(() => {
    try {
      localStorage.setItem(PLAN_STORAGE_KEY, JSON.stringify(entries));
    } catch {
      // Ignore storage restrictions
    }
  }, [entries]);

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
      let added = false;
      setEntries((prev) => {
        const exists = prev.some((item) => item.placeId === placeId);
        if (exists) {
          added = false;
          return normalizeOrders(prev.filter((item) => item.placeId !== placeId));
        }
        added = true;
        const place = placeLookup.get(placeId);
        const slot = inferDefaultSlot(place);
        const nextOrder = prev.filter((item) => item.timeSlot === slot).length;
        return [...prev, { placeId, timeSlot: slot, order: nextOrder, note: '' }];
      });
      return added;
    },
    [placeLookup]
  );

  const removeItem = useCallback((placeId: string) => {
    setEntries((prev) => normalizeOrders(prev.filter((item) => item.placeId !== placeId)));
  }, []);

  const updateSlot = useCallback((placeId: string, timeSlot: DateTimeSlot) => {
    setEntries((prev) => {
      const target = prev.find((item) => item.placeId === placeId);
      if (!target || target.timeSlot === timeSlot) return prev;
      const others = prev.filter((item) => item.placeId !== placeId);
      const maxOrderInSlot = others.filter((item) => item.timeSlot === timeSlot).length;
      return normalizeOrders([...others, { ...target, timeSlot, order: maxOrderInSlot }]);
    });
  }, []);

  const moveItem = useCallback((placeId: string, direction: 'up' | 'down') => {
    setEntries((prev) => {
      const target = prev.find((item) => item.placeId === placeId);
      if (!target) return prev;

      const sameSlot = prev
        .filter((item) => item.timeSlot === target.timeSlot)
        .sort((a, b) => a.order - b.order);

      const index = sameSlot.findIndex((item) => item.placeId === placeId);
      const swapIndex = direction === 'up' ? index - 1 : index + 1;
      if (index < 0 || swapIndex < 0 || swapIndex >= sameSlot.length) return prev;

      const reordered = [...sameSlot];
      [reordered[index], reordered[swapIndex]] = [reordered[swapIndex], reordered[index]];

      const updatedSlotItems = reordered.map((item, idx) => ({ ...item, order: idx }));
      const otherSlotItems = prev.filter((item) => item.timeSlot !== target.timeSlot);
      return [...otherSlotItems, ...updatedSlotItems];
    });
  }, []);

  const updateNote = useCallback((placeId: string, note: string) => {
    setEntries((prev) =>
      prev.map((item) => (item.placeId === placeId ? { ...item, note } : item))
    );
  }, []);

  const clearAll = useCallback(() => {
    setEntries([]);
  }, []);

  return {
    entries,
    favoriteIds,
    notesByPlaceId,
    toggleFavorite,
    removeItem,
    updateSlot,
    moveItem,
    updateNote,
    clearAll
  };
}
