# GDGC MSIT — Official Community Website

Full-stack community platform for **Google Developer Groups on Campus — Meghnad Saha Institute of Technology (GDGC MSIT), Kolkata, West Bengal, India**, built with React, TypeScript, Tailwind CSS, React Router, Firebase Authentication, and Cloud Firestore.

---

## Project Architecture

```
src/
├── components/
│   ├── common/          # Isolated Logo placeholder, MediaPlaceholder, PasswordInput, ProtectedRoutes, ErrorBoundary
│   └── layout/          # Sticky Navbar (with theme toggle & mobile drawer) and Footer
├── context/             # ThemeContext (localStorage + .dark class), AuthContext (onAuthStateChanged + admin check)
├── data/                # Editable config, social links, domains, verified/placeholder events, projects, team, FAQ
├── firebase/            # Firebase initialization (config.ts) and structured error handling (errors.ts)
├── pages/               # HomePage, RegisterPage, LoginPage, MemberDashboardPage, AdminLoginPage, AdminDashboardPage
├── sections/            # Modular public homepage sections (Hero -> About -> Domains -> Events -> Projects -> Impact -> Team -> Testimonials -> FAQ -> Contact)
├── services/            # authService.ts and databaseService.ts
├── types/               # Shared TypeScript interfaces matching firebase-blueprint.json
└── utils/               # Pure validation, sanitization, filtering, and pagination logic + node:test unit tests
```

---

## Customizing Placeholders (Logo, Photos, Team, Social Links)

1. **Official Logo (`src/components/common/Logo.tsx`)**:
   Replace the `<span data-logo-placeholder="true">LOGO</span>` element with your official `<img src="/your-logo.svg" alt="GDGC MSIT" />` or inline `<svg>`. The component is completely isolated from the rest of the UI.
2. **Social Links & Contact Email (`src/data/siteConfig.ts`)**:
   Update `SITE_CONFIG.contactEmail` and the `SOCIAL_LINKS` URLs (`LinkedIn`, `Instagram`, `GitHub`).
3. **Events, Projects, Team & Metrics (`src/data/communityData.ts` or Admin Dashboard)**:
   Events, projects, team slots, and impact metrics use clearly labelled placeholders where official dates, names, or photographs were not supplied. You can edit them directly in `src/data/communityData.ts` or sync them into Cloud Firestore via the **Site Content** tab inside the Admin Console (`/admin`).

---

## Firebase Setup & Authentication Configuration

The app reads its Firebase configuration from `firebase-applet-config.json` (and connects explicitly to the provisioned named Firestore database `firebaseConfig.firestoreDatabaseId`).

### 1. Enable Email/Password & Google Sign-In Providers

- Open the [Firebase Console](https://console.firebase.google.com/) for your project.
- Navigate to **Authentication -> Sign-in method**.
- **Google** is pre-enabled for popup sign-in.
- To enable **Email & Password registration, login, password reset, and email verification**:
  1. Click **Add new provider** -> **Email/Password**.
  2. Toggle **Enable** and save.

---

## Cloud Firestore Database Design (`firebase-blueprint.json`)

- `users/{uid}`: Private member profiles (`uid`, `fullName`, `email`, `department`, `academicYear`, `interests`, `skills`, `reasonForJoining`, `membershipStatus`, `createdAt`, `updatedAt`). Passwords are **never** stored in Firestore.
- `admins/{uid}`: Protected administrator allowlist (`uid`, `email`, `role`, `createdAt`).
- `events/{eventId}`, `projects/{projectId}`, `teamMembers/{memberId}`, `communityMetrics/{metricId}`: Publicly readable chapter data; writable only by verified admins.
- `contactMessages/{messageId}`: Public inquiry submissions (`status: 'new'`); readable and updatable only by admins.

---

## Firestore Security Rules & First Admin Provisioning

Security rules are defined in `firestore.rules` and verified with `@firebase/eslint-plugin-security-rules`.

### How the Rules Protect Data
1. **Default-Deny Catch-All**: All unspecified paths are denied by default.
2. **PII Isolation (`/users/{uid}`)**: A signed-in member can `get` and `update` only their own document (`request.auth.uid == userId`), cannot `list` all members, and cannot alter protected fields (`membershipStatus`, `uid`, `email`, `createdAt`).
3. **Strict Validation**: Every document write passes `isValidUser`, `isValidContactMessage`, etc., verifying field types, string sizes, array bounds, and server timestamps (`request.time`).
4. **No Self-Admin Escalation**: Regular users cannot write to `/admins`. Only `isAdmin()` can list `/users`, update `membershipStatus`, or read `/contactMessages`.

### First Admin Setup Procedure
There is **no public admin registration page**. To establish an administrator:
1. Ensure the account's email is verified in Firebase Authentication.
2. Either sign in with the bootstrapped administrator account configured in `firestore.rules` (`blissdiya@gmail.com`) OR manually create a document in the Firestore Console at:
   - Collection: `admins`
   - Document ID: `<ADMIN_USER_UID>` (copied from Firebase Authentication -> Users)
   - Fields:
     - `uid`: `"<ADMIN_USER_UID>"` (string)
     - `email`: `"admin@example.com"` (string)
     - `role`: `"super_admin"` (string)
     - `createdAt`: `<Server Timestamp>`
3. Visit `/admin/login` and sign in with that administrator account.

---

## Local Development & Testing

```bash
# Install dependencies
npm install

# Run pure logic unit tests
npx --yes tsx --test src/utils/validation.test.ts

# Lint Firestore security rules
npx eslint firestore.rules

# Type-check & build production bundle
npm run lint
npm run build

# Start development server (port 3000)
npm run dev
```
