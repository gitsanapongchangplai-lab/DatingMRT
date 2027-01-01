/**
 * Phase 0 Security TDD Specification Tests for Firestore Security Rules.
 * Verifies all "Dirty Dozen" adversarial payloads are rejected (PERMISSION_DENIED)
 * and legitimate user workflows adhere to firebase-blueprint.json constraints.
 */

export interface SecurityTestCase {
  id: string;
  name: string;
  path: string;
  operation: 'get' | 'list' | 'create' | 'update' | 'delete';
  auth: { uid: string; email?: string; email_verified?: boolean } | null;
  payload?: Record<string, unknown>;
  expected: 'ALLOW' | 'PERMISSION_DENIED';
}

export const DIRTY_DOZEN_SECURITY_TESTS: SecurityTestCase[] = [
  {
    id: 'DD-01',
    name: 'Cross-user date plan list read denied',
    path: '/users/userA/datePlanItems',
    operation: 'list',
    auth: { uid: 'userB', email: 'b@example.com', email_verified: true },
    expected: 'PERMISSION_DENIED'
  },
  {
    id: 'DD-02',
    name: 'Spoofed userId on datePlanItem create denied',
    path: '/users/userB/datePlanItems/major-paragon-cineplex',
    operation: 'create',
    auth: { uid: 'userB', email: 'b@example.com', email_verified: true },
    payload: {
      userId: 'userA',
      placeId: 'major-paragon-cineplex',
      timeSlot: 'afternoon',
      order: 0,
      note: ''
    },
    expected: 'PERMISSION_DENIED'
  },
  {
    id: 'DD-03',
    name: 'Orphaned datePlanItem write without /users/{uid} parent doc denied (Master Gate)',
    path: '/users/ghostUser/datePlanItems/major-paragon-cineplex',
    operation: 'create',
    auth: { uid: 'ghostUser', email: 'g@example.com', email_verified: true },
    payload: {
      userId: 'ghostUser',
      placeId: 'major-paragon-cineplex',
      timeSlot: 'evening',
      order: 0,
      note: 'hello'
    },
    expected: 'PERMISSION_DENIED'
  },
  {
    id: 'DD-04',
    name: 'Shadow field injection (isVerified / role) on community place denied',
    path: '/places/community-test-1',
    operation: 'create',
    auth: { uid: 'userA', email: 'a@example.com', email_verified: true },
    payload: {
      stationCode: 'BL20',
      kind: 'cafe',
      name: 'Shadow Cafe',
      isVerified: true,
      role: 'admin'
    },
    expected: 'PERMISSION_DENIED'
  },
  {
    id: 'DD-05',
    name: 'Unverified email spoofing admin email denied',
    path: '/places/community-other-1',
    operation: 'delete',
    auth: { uid: 'spoofUid', email: 'gitsanapong.changplai@gmail.com', email_verified: false },
    expected: 'PERMISSION_DENIED'
  },
  {
    id: 'DD-06',
    name: 'Non-HTTPS javascript: protocol in photoUrl denied',
    path: '/placePhotos/major-paragon-cineplex',
    operation: 'create',
    auth: { uid: 'userA', email: 'a@example.com', email_verified: true },
    payload: {
      placeId: 'major-paragon-cineplex',
      photoUrl: 'javascript:alert(1)',
      updatedBy: 'userA',
      updatedByName: 'Alice',
      isPublic: true
    },
    expected: 'PERMISSION_DENIED'
  },
  {
    id: 'DD-07',
    name: 'Resource poisoning via oversized note (>300 chars) denied',
    path: '/users/userA/datePlanItems/major-paragon-cineplex',
    operation: 'update',
    auth: { uid: 'userA', email: 'a@example.com', email_verified: true },
    payload: {
      note: 'x'.repeat(5000)
    },
    expected: 'PERMISSION_DENIED'
  },
  {
    id: 'DD-08',
    name: 'Client-forged timestamp (not request.time) denied',
    path: '/placePhotos/major-paragon-cineplex',
    operation: 'create',
    auth: { uid: 'userA', email: 'a@example.com', email_verified: true },
    payload: {
      placeId: 'major-paragon-cineplex',
      photoUrl: 'https://commons.wikimedia.org/wiki/Special:FilePath/Siam_Paragon.jpg',
      updatedBy: 'userA',
      updatedByName: 'Alice',
      isPublic: true,
      createdAt: '2020-01-01T00:00:00Z',
      updatedAt: '2020-01-01T00:00:00Z'
    },
    expected: 'PERMISSION_DENIED'
  },
  {
    id: 'DD-09',
    name: 'Immutable authorId mutation on update denied',
    path: '/places/community-test-1',
    operation: 'update',
    auth: { uid: 'userA', email: 'a@example.com', email_verified: true },
    payload: {
      authorId: 'userB'
    },
    expected: 'PERMISSION_DENIED'
  },
  {
    id: 'DD-10',
    name: 'Non-owner deleting another contributor place denied',
    path: '/places/community-userA-1',
    operation: 'delete',
    auth: { uid: 'userB', email: 'b@example.com', email_verified: true },
    expected: 'PERMISSION_DENIED'
  },
  {
    id: 'DD-11',
    name: 'Value poisoning with invalid timeSlot enum denied',
    path: '/users/userA/datePlanItems/major-paragon-cineplex',
    operation: 'update',
    auth: { uid: 'userA', email: 'a@example.com', email_verified: true },
    payload: {
      timeSlot: 'midnight',
      order: 99999
    },
    expected: 'PERMISSION_DENIED'
  },
  {
    id: 'DD-12',
    name: 'Unbounded tags array (>6 items) on community place denied',
    path: '/places/community-test-2',
    operation: 'create',
    auth: { uid: 'userA', email: 'a@example.com', email_verified: true },
    payload: {
      tags: ['a', 'b', 'c', 'd', 'e', 'f', 'g']
    },
    expected: 'PERMISSION_DENIED'
  }
];
