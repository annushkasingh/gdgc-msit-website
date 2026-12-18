# GDGC MSIT Security Specification (Phase 0)

## 1. Data Invariants

1. **Public vs Private Boundary (PII Isolation)**: `events`, `projects`, `teamMembers`, and `communityMetrics` contain only public chapter display data and never store personal email addresses, student roll numbers, or private contact messages. `members`, `eventRegistrations`, `contactMessages`, and `admins` are strictly private and never readable via blanket `isSignedIn()` rules.
2. **RBAC Anti-Escalation**: Only the bootstrapped chapter administrator (`blissdiya@gmail.com` with `email_verified == true`) or users present in `/admins/{uid}` have admin privileges. A member creating `/members/{uid}` must have `uid == request.auth.uid`, `role == 'member'`, and `status == 'pending'`, and cannot mutate `role`, `status`, `uid`, or `createdAt` on update.
3. **Referential Integrity on RSVPs**: An `/eventRegistrations/{regId}` document cannot be created unless `uid == request.auth.uid`, `eventId` exists in `/events/{eventId}`, and `createdAt == request.time`.
4. **Strict Timestamp & Shape Enforcement**: Every document creation sets `createdAt == request.time` (and `updatedAt == request.time` where present) and rejects undeclared "shadow" keys via `keys().hasAll(...) && keys().hasOnly(...)`.
5. **Path Variable Hardening**: Every single-document `get`, `create`, `update`, and `delete` rule validates document IDs with `isValidId(id)` (`^[a-zA-Z0-9_-]+$`, `<= 128` chars).

## 2. The "Dirty Dozen" Adversarial Payloads

1. **Self-Admin Role Escalation**: Member creates `/members/{uid}` with `{ role: 'admin', status: 'approved' }`. Expected: `PERMISSION_DENIED`.
2. **Shadow Field Injection on Member Profile**: Member creates `/members/{uid}` with an extra undocumented key `{ isVerifiedLead: true }`. Expected: `PERMISSION_DENIED`.
3. **Cross-User Profile Overwrite**: User A attempts to update `/members/{userB_uid}`. Expected: `PERMISSION_DENIED`.
4. **Member Status Tampering**: Member updates their own `/members/{uid}` attempting to change `status` from `'pending'` to `'approved'`. Expected: `PERMISSION_DENIED`.
5. **PII Blanket List Scraping**: Non-admin authenticated user runs `list` query on `/members` without `where('uid', '==', auth.uid)` or queries `/contactMessages`. Expected: `PERMISSION_DENIED`.
6. **Spoofed RSVP Identity**: User A creates `/eventRegistrations/{id}` with `uid: 'userB'`. Expected: `PERMISSION_DENIED`.
7. **Orphaned Event RSVP**: User creates `/eventRegistrations/{id}` referencing nonexistent `eventId: 'fake-event-999'`. Expected: `PERMISSION_DENIED`.
8. **Backdated Timestamp Spoofing**: User submits `createdAt` set to a client-chosen past timestamp instead of `request.time`. Expected: `PERMISSION_DENIED`.
9. **Non-Admin Event Tampering**: Regular member attempts `create` or `update` on `/events/{eventId}` or `/communityMetrics/{metricId}`. Expected: `PERMISSION_DENIED`.
10. **Oversized Denial-of-Wallet Payload**: Sender submits `/contactMessages/{id}` with a 50,000-character `message` or a 1,500-character document ID. Expected: `PERMISSION_DENIED`.
11. **Unverified Email Spoofing**: Authenticated user with `email_verified: false` attempts to impersonate bootstrapped admin or write member data. Expected: `PERMISSION_DENIED`.
12. **Contact Inquiry Status Forgery**: Visitor creates `/contactMessages/{id}` with `status: 'resolved'` instead of `'new'`. Expected: `PERMISSION_DENIED`.
