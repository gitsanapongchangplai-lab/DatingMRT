import { useCallback, useEffect, useState } from 'react';
import {
  collection,
  deleteDoc,
  doc,
  getDoc,
  limit,
  onSnapshot,
  query,
  serverTimestamp,
  setDoc,
  updateDoc,
  where
} from 'firebase/firestore';
import { useFirebase } from '../components/FirebaseProvider';
import { BLUEPRINT_LIMITS, db, handleFirestoreError, OperationType } from '../lib/firebase';
import {
  CommunityPlaceInput,
  PlaceItem,
  PlacePhotoOverrideRecord
} from '../types/dateGuide';

export interface CommunityPlaceRecord extends PlaceItem {
  stationCode: string;
}

function clampString(value: string, maxLen: number): string {
  return value.trim().slice(0, maxLen);
}

function sanitizeDisplayName(name?: string | null, email?: string | null): string {
  const raw = (name || email?.split('@')[0] || 'Rail Date Member').trim();
  return raw.slice(0, BLUEPRINT_LIMITS.displayNameMaxLength) || 'Rail Date Member';
}

function generateValidPlaceId(stationCode: string): string {
  const cleanCode = stationCode.toLowerCase().replace(/[^a-z0-9]/g, '');
  const rand = Math.random().toString(36).slice(2, 8);
  return `comm-${cleanCode}-${Date.now().toString(36)}-${rand}`.slice(
    0,
    BLUEPRINT_LIMITS.idMaxLength
  );
}

export function useCommunityCatalog() {
  const { user, authReady } = useFirebase();
  const [communityPlaces, setCommunityPlaces] = useState<CommunityPlaceRecord[]>([]);
  const [photoOverrides, setPhotoOverrides] = useState<Map<string, PlacePhotoOverrideRecord>>(
    () => new Map()
  );

  // Live public catalog subscription (strictly matches firestore.rules isPublic == true + bounded limit)
  useEffect(() => {
    if (!authReady) return;

    const placesPath = 'places';
    const placesQuery = query(
      collection(db, placesPath),
      where('isPublic', '==', true),
      limit(100)
    );

    const unsubscribePlaces = onSnapshot(
      placesQuery,
      (snapshot) => {
        const next: CommunityPlaceRecord[] = [];
        snapshot.forEach((docSnap) => {
          const data = docSnap.data();
          if (typeof data.stationCode !== 'string' || typeof data.name !== 'string') return;
          const kind = data.kind === 'cafe' ? 'cafe' : 'stroll';
          const photo = typeof data.photo === 'string' ? data.photo : '';
          next.push({
            id: docSnap.id,
            stationCode: data.stationCode,
            kind,
            pinNumber: kind === 'stroll' ? '★+' : '+',
            name: data.name,
            thaiSubtitle: typeof data.thaiSubtitle === 'string' ? data.thaiSubtitle : '',
            badge: typeof data.badge === 'string' ? data.badge : 'แนะนำโดยสมาชิก',
            badgeType:
              data.badgeType === 'festive' ||
              data.badgeType === 'nature' ||
              data.badgeType === 'local' ||
              data.badgeType === 'date' ||
              data.badgeType === 'mall' ||
              data.badgeType === 'cinema'
                ? data.badgeType
                : kind === 'stroll'
                  ? 'date'
                  : 'local',
            tags: Array.isArray(data.tags)
              ? data.tags.filter((t): t is string => typeof t === 'string').slice(0, 6)
              : [kind === 'stroll' ? 'hangout' : 'cozy-date'],
            lat: typeof data.lat === 'number' ? data.lat : 13.7563,
            lng: typeof data.lng === 'number' ? data.lng : 100.5018,
            walkMins: typeof data.walkMins === 'number' ? data.walkMins : 5,
            walkMeters: typeof data.walkMeters === 'number' ? data.walkMeters : 350,
            walkNote: typeof data.walkNote === 'string' ? data.walkNote : '',
            rating: 4.8,
            reviewCount: 'สมาชิกแนะนำ',
            hours: typeof data.hours === 'string' ? data.hours : 'ทุกวัน 10:00 - 20:00 น.',
            priceRange: typeof data.priceRange === 'string' ? data.priceRange : '100 - 250฿',
            minPrice: typeof data.minPrice === 'number' ? data.minPrice : 100,
            address: typeof data.address === 'string' ? data.address : '',
            phone: '-',
            photo,
            defaultPhoto: photo,
            mapUrl: typeof data.mapUrl === 'string' ? data.mapUrl : '',
            shortReview: typeof data.shortReview === 'string' ? data.shortReview : '',
            fullReview: typeof data.fullReview === 'string' ? data.fullReview : '',
            cozyTip: typeof data.cozyTip === 'string' ? data.cozyTip : '',
            signatureMenus: [
              {
                name: kind === 'stroll' ? 'จุดนัดเดทแนะนำโดยสมาชิก' : 'เมนูแนะนำหน้าร้าน',
                price: typeof data.priceRange === 'string' ? data.priceRange : 'ดูหน้าร้าน'
              }
            ],
            amenities: [
              typeof data.exitBadge === 'string' && data.exitBadge.trim()
                ? data.exitBadge.trim()
                : `ใกล้สถานี ${data.stationCode}`,
              'เพิ่มโดยสมาชิก BKK Rail Cozy Date'
            ],
            exitBadge: typeof data.exitBadge === 'string' && data.exitBadge ? data.exitBadge : undefined,
            showtimeUrl:
              typeof data.showtimeUrl === 'string' && data.showtimeUrl ? data.showtimeUrl : undefined,
            isCommunity: true,
            authorId: typeof data.authorId === 'string' ? data.authorId : undefined,
            authorName: typeof data.authorName === 'string' ? data.authorName : undefined
          });
        });
        setCommunityPlaces(next);
      },
      (error) => {
        try {
          handleFirestoreError(error, OperationType.LIST, placesPath);
        } catch {
          // Structured error logged for diagnostics
        }
      }
    );

    const photosPath = 'placePhotos';
    const photosQuery = query(
      collection(db, photosPath),
      where('isPublic', '==', true),
      limit(200)
    );

    const unsubscribePhotos = onSnapshot(
      photosQuery,
      (snapshot) => {
        const nextMap = new Map<string, PlacePhotoOverrideRecord>();
        snapshot.forEach((docSnap) => {
          const data = docSnap.data();
          if (typeof data.photoUrl === 'string' && BLUEPRINT_LIMITS.httpsUrlPattern.test(data.photoUrl)) {
            nextMap.set(docSnap.id, {
              placeId: docSnap.id,
              photoUrl: data.photoUrl,
              updatedBy: typeof data.updatedBy === 'string' ? data.updatedBy : '',
              updatedByName: typeof data.updatedByName === 'string' ? data.updatedByName : 'สมาชิก'
            });
          }
        });
        setPhotoOverrides(nextMap);
      },
      (error) => {
        try {
          handleFirestoreError(error, OperationType.LIST, photosPath);
        } catch {
          // Structured error logged for diagnostics
        }
      }
    );

    return () => {
      unsubscribePlaces();
      unsubscribePhotos();
    };
  }, [authReady]);

  const addCommunityPlace = useCallback(
    async (input: CommunityPlaceInput): Promise<string> => {
      if (!user || !user.emailVerified) {
        throw new Error('กรุณาเข้าสู่ระบบด้วยบัญชีกูเกิลที่ยืนยันแล้วก่อนเพิ่มสถานที่');
      }

      const photoUrl = clampString(input.photo, BLUEPRINT_LIMITS.photoUrlMaxLength);
      if (!BLUEPRINT_LIMITS.httpsUrlPattern.test(photoUrl)) {
        throw new Error('URL รูปถ่ายจริงต้องขึ้นต้นด้วย https://');
      }

      const mapUrl = clampString(input.mapUrl, BLUEPRINT_LIMITS.mapUrlMaxLength);
      if (!BLUEPRINT_LIMITS.httpsUrlPattern.test(mapUrl)) {
        throw new Error('ลิงก์ Google Maps ต้องขึ้นต้นด้วย https://');
      }

      const stationCode = clampString(input.stationCode.toUpperCase(), 6);
      if (!BLUEPRINT_LIMITS.stationCodePattern.test(stationCode)) {
        throw new Error('รหัสสถานีไม่ถูกต้อง');
      }

      const placeId = generateValidPlaceId(stationCode);
      const path = `places/${placeId}`;

      const cleanTags = input.tags
        .map((t) => clampString(t, BLUEPRINT_LIMITS.tagMaxLength))
        .filter(Boolean)
        .slice(0, BLUEPRINT_LIMITS.maxTags);
      if (cleanTags.length === 0) {
        cleanTags.push(input.kind === 'stroll' ? 'hangout' : 'cozy-date');
      }

      const walkMins = Math.min(60, Math.max(1, Math.round(input.walkMins)));
      const walkMeters = Math.min(5000, Math.max(10, Math.round(input.walkMeters || walkMins * 75)));
      const minPrice = Math.min(10000, Math.max(0, Math.round(input.minPrice)));
      const lat = Math.min(14.2, Math.max(13.4, input.lat));
      const lng = Math.min(100.95, Math.max(100.2, input.lng));

      const payload: Record<string, unknown> = {
        stationCode,
        kind: input.kind,
        name: clampString(input.name, BLUEPRINT_LIMITS.placeNameMaxLength),
        thaiSubtitle:
          clampString(input.thaiSubtitle, BLUEPRINT_LIMITS.subtitleMaxLength) ||
          clampString(input.name, BLUEPRINT_LIMITS.subtitleMaxLength),
        badge:
          clampString(input.badge, BLUEPRINT_LIMITS.badgeMaxLength) ||
          (input.kind === 'stroll' ? 'จุดเดินเล่นแนะนำ' : 'คาเฟ่แนะนำ'),
        badgeType: input.badgeType,
        tags: cleanTags,
        lat,
        lng,
        walkMins,
        walkMeters,
        walkNote:
          clampString(input.walkNote, BLUEPRINT_LIMITS.walkNoteMaxLength) ||
          `เดินจากสถานี ${stationCode} ประมาณ ${walkMins} นาที`,
        hours: clampString(input.hours, BLUEPRINT_LIMITS.hoursMaxLength) || 'ทุกวัน 10:00 - 20:00 น.',
        priceRange: clampString(input.priceRange, BLUEPRINT_LIMITS.priceRangeMaxLength) || '100 - 250฿',
        minPrice,
        address:
          clampString(input.address, BLUEPRINT_LIMITS.addressMaxLength) ||
          `ใกล้สถานีรถไฟฟ้า ${stationCode} กรุงเทพฯ`,
        photo: photoUrl,
        mapUrl,
        shortReview: clampString(input.shortReview, BLUEPRINT_LIMITS.shortReviewMaxLength),
        fullReview:
          clampString(input.fullReview, BLUEPRINT_LIMITS.fullReviewMaxLength) ||
          clampString(input.shortReview, BLUEPRINT_LIMITS.fullReviewMaxLength),
        cozyTip:
          clampString(input.cozyTip, BLUEPRINT_LIMITS.cozyTipMaxLength) ||
          'แนะนำแวะช่วงบ่ายแสงสวย บรรยากาศนั่งชิลล์สบายๆ',
        authorId: user.uid,
        authorName: sanitizeDisplayName(user.displayName, user.email),
        isPublic: true,
        createdAt: serverTimestamp(),
        updatedAt: serverTimestamp()
      };

      const cleanExitBadge = input.exitBadge
        ? clampString(input.exitBadge, BLUEPRINT_LIMITS.exitBadgeMaxLength)
        : '';
      if (cleanExitBadge) {
        payload.exitBadge = cleanExitBadge;
      }

      const cleanShowtimeUrl = input.showtimeUrl
        ? clampString(input.showtimeUrl, BLUEPRINT_LIMITS.mapUrlMaxLength)
        : '';
      if (cleanShowtimeUrl && BLUEPRINT_LIMITS.httpsUrlPattern.test(cleanShowtimeUrl)) {
        payload.showtimeUrl = cleanShowtimeUrl;
      }

      try {
        await setDoc(doc(db, 'places', placeId), payload);
        return placeId;
      } catch (error) {
        handleFirestoreError(error, OperationType.CREATE, path);
      }
    },
    [user]
  );

  const deleteCommunityPlace = useCallback(
    async (placeId: string): Promise<void> => {
      if (!user || !user.emailVerified) {
        throw new Error('กรุณาเข้าสู่ระบบก่อนลบสถานที่');
      }
      if (!BLUEPRINT_LIMITS.idPattern.test(placeId)) {
        throw new Error('รหัสสถานที่ไม่ถูกต้อง');
      }
      const path = `places/${placeId}`;
      try {
        await deleteDoc(doc(db, 'places', placeId));
      } catch (error) {
        handleFirestoreError(error, OperationType.DELETE, path);
      }
    },
    [user]
  );

  const savePhotoOverride = useCallback(
    async (placeId: string, rawPhotoUrl: string): Promise<void> => {
      if (!user || !user.emailVerified) {
        throw new Error('กรุณาเข้าสู่ระบบด้วย Google ก่อนเปลี่ยนรูปสถานที่');
      }
      if (!BLUEPRINT_LIMITS.idPattern.test(placeId) || placeId.length > BLUEPRINT_LIMITS.idMaxLength) {
        throw new Error('รหัสสถานที่ไม่ถูกต้อง');
      }

      const photoUrl = clampString(rawPhotoUrl, BLUEPRINT_LIMITS.photoUrlMaxLength);
      if (!BLUEPRINT_LIMITS.httpsUrlPattern.test(photoUrl)) {
        throw new Error('กรุณาวาง URL รูปจริงที่ขึ้นต้นด้วย https://');
      }

      const path = `placePhotos/${placeId}`;
      const ref = doc(db, 'placePhotos', placeId);
      const displayName = sanitizeDisplayName(user.displayName, user.email);

      try {
        const existingSnap = await getDoc(ref);
        if (existingSnap.exists()) {
          await updateDoc(ref, {
            photoUrl,
            updatedBy: user.uid,
            updatedByName: displayName,
            updatedAt: serverTimestamp()
          });
        } else {
          await setDoc(ref, {
            placeId,
            photoUrl,
            updatedBy: user.uid,
            updatedByName: displayName,
            isPublic: true,
            createdAt: serverTimestamp(),
            updatedAt: serverTimestamp()
          });
        }
      } catch (error) {
        handleFirestoreError(error, OperationType.WRITE, path);
      }
    },
    [user]
  );

  const resetPhotoOverride = useCallback(
    async (placeId: string): Promise<void> => {
      if (!user || !user.emailVerified) {
        throw new Error('กรุณาเข้าสู่ระบบก่อนรีเซ็ตรูป');
      }
      const path = `placePhotos/${placeId}`;
      try {
        await deleteDoc(doc(db, 'placePhotos', placeId));
      } catch (error) {
        handleFirestoreError(error, OperationType.DELETE, path);
      }
    },
    [user]
  );

  return {
    communityPlaces,
    photoOverrides,
    addCommunityPlace,
    deleteCommunityPlace,
    savePhotoOverride,
    resetPhotoOverride
  };
}
