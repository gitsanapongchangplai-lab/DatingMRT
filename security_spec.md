# Security Specification & Payload-First TDD — BKK Rail Cozy Date

## 1. Data Invariants
1. **Owner-Only Private Date Plans (Master Gate + PII Isolation)**: Every `/users/{userId}/datePlanItems/{placeId}` document MUST belong strictly to `request.auth.uid == userId`, MUST require an existing parent `/users/{userId}` document (`get(...).data.uid == userId`), and MUST NEVER be readable or writable by any other user.
2. **Verified Identity Only**: All write operations across `/users`, `/users/{userId}/datePlanItems`, `/places`, and `/placePhotos` MUST require `request.auth != null && request.auth.token.email_verified == true`.
3. **Immutable Ownership & Timestamps**: `authorId`, `userId`, `placeId`, and `createdAt` MUST be immutable after creation. Every `createdAt` (on create) and `updatedAt` (on create/update) MUST strictly equal `request.time`.
4. **No Shadow Fields / No Value Poisoning**: Every create enforces `hasAll` + `hasOnly` and every update enforces `isValid[Entity]()` + `affectedKeys().hasOnly(...)` + `.size()` checks on every string and array.
5. **Safe URLs Only**: Every `photo`, `photoUrl`, `mapUrl`, and optional `showtimeUrl` MUST match `^https://.+` (rejecting `javascript:`, `data:`, and `http://` injection payloads).
6. **No Blanket List Reads**: Every `allow list` explicitly checks `resource.data` (`resource.data.userId == request.auth.uid` for private items; `resource.data.isPublic == true` for public catalog items).

## 2. The "Dirty Dozen" Attack Payloads (Must Return `PERMISSION_DENIED`)
1. **Cross-User Date Plan Read**: Authenticated user B attempts `get` or `list` on `/users/userA/datePlanItems`.
2. **Cross-User Date Plan Spoofed Create**: User B attempts to create `/users/userB/datePlanItems/p1` with `userId: "userA"`.
3. **Orphaned Subcollection Write (Master Gate Bypass)**: User A attempts to create `/users/userA/datePlanItems/p1` without an existing `/users/userA` parent profile document.
4. **Shadow Field Injection on Community Place**: User A creates `/places/custom-1` with an extra ghost field `{ isVerified: true }` or `{ role: "admin" }`.
5. **Email Spoofing Attack (Unverified Admin Email)**: Attacker sends token with `email: "gitsanapong.changplai@gmail.com"` and `email_verified: false` to delete another user's place.
6. **XSS / Protocol Injection in Photo URL**: User A submits `photoUrl: "javascript:alert(1)"` or `photoUrl: "data:text/html,..."` to `/placePhotos/major-paragon-cineplex`.
7. **Resource Poisoning / Denial of Wallet via Oversized String**: User A submits a 50KB `note` on `/users/userA/datePlanItems/p1` or a 2KB document ID `/places/aaaa...`.
8. **Client-Forged Timestamp**: User A creates a place with `createdAt` set to a past client timestamp instead of `serverTimestamp()` (`request.time`).
9. **Immutable Field Mutation (Owner Hijack)**: User A updates `/places/custom-1` attempting to mutate `authorId` or `createdAt`.
10. **Non-Owner Place Deletion**: User B attempts to delete `/places/custom-1` owned by User A.
11. **Value Poisoning on Allowed Update Key**: User A updates `/users/userA/datePlanItems/p1` setting `timeSlot: "midnight"` (invalid enum) or `order: 99999`.
12. **Unbounded Array / Invalid Element Type on Tags**: User A creates `/places/custom-2` with `tags: ["a","b","c","d","e","f","g"]` (>6 items) or `tags: [123]`.
