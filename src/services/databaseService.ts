import {
  addDoc,
  collection,
  deleteDoc,
  doc,
  getDoc,
  getDocs,
  limit,
  orderBy,
  query,
  serverTimestamp,
  setDoc,
  updateDoc,
  writeBatch,
} from 'firebase/firestore';
import { BOOTSTRAPPED_ADMIN_EMAILS, db } from '../firebase/config';
import { OperationType, handleFirestoreError } from '../firebase/errors';
import {
  INITIAL_EVENTS_DATA,
  INITIAL_METRICS_DATA,
  INITIAL_PROJECTS_DATA,
  INITIAL_TEAM_DATA,
} from '../data/communityData';
import type {
  AcademicYear,
  CommunityEvent,
  CommunityMetric,
  CommunityProject,
  ContactMessageRecord,
  ContactStatus,
  ContactTopic,
  MemberProfile,
  MembershipStatus,
  TeamMemberSlot,
} from '../types';
import { sanitizeMemberPayload } from '../utils/validation';

// --- Admin Authorization Check ---

export async function checkAdminAuthorization(
  uid: string,
  email: string | null | undefined,
  emailVerified: boolean
): Promise<boolean> {
 if (emailVerified && email && BOOTSTRAPPED_ADMIN_EMAILS.includes(email)) {
  return true;
}
  const path = `admins/${uid}`;
  try {
    const snap = await getDoc(doc(db, 'admins', uid));
    return snap.exists() && emailVerified;
  } catch (error) {
    handleFirestoreError(error, OperationType.GET, path);
  }
}

// --- User / Member Profile Operations ---

export async function fetchMemberProfile(uid: string): Promise<MemberProfile | null> {
  const path = `users/${uid}`;
  try {
    const snap = await getDoc(doc(db, 'users', uid));
    if (!snap.exists()) return null;
    return snap.data() as MemberProfile;
  } catch (error) {
    handleFirestoreError(error, OperationType.GET, path);
  }
}

export async function createMemberProfile(
  uid: string,
  email: string,
  input: {
    fullName: string;
    department: string;
    academicYear: AcademicYear;
    interests: string[];
    skills: string[];
    reasonForJoining: string;
  }
): Promise<MemberProfile> {
  const path = `users/${uid}`;
  const sanitized = sanitizeMemberPayload(input);
  const payload = {
    uid,
    fullName: sanitized.fullName,
    email,
    department: sanitized.department,
    academicYear: sanitized.academicYear,
    interests: sanitized.interests,
    skills: sanitized.skills,
    reasonForJoining: sanitized.reasonForJoining,
    membershipStatus: 'pending' as MembershipStatus,
    createdAt: serverTimestamp(),
    updatedAt: serverTimestamp(),
  };

  try {
    await setDoc(doc(db, 'users', uid), payload);
    const created = await getDoc(doc(db, 'users', uid));
    return (created.data() as MemberProfile) ?? ({ ...payload, createdAt: null, updatedAt: null } as MemberProfile);
  } catch (error) {
    handleFirestoreError(error, OperationType.CREATE, path);
  }
}

export async function updateOwnMemberProfile(
  uid: string,
  input: {
    fullName: string;
    department: string;
    academicYear: AcademicYear;
    interests: string[];
    skills: string[];
    reasonForJoining: string;
  }
): Promise<void> {
  const path = `users/${uid}`;
  const sanitized = sanitizeMemberPayload(input);
  try {
    await updateDoc(doc(db, 'users', uid), {
      fullName: sanitized.fullName,
      department: sanitized.department,
      academicYear: sanitized.academicYear,
      interests: sanitized.interests,
      skills: sanitized.skills,
      reasonForJoining: sanitized.reasonForJoining,
      updatedAt: serverTimestamp(),
    });
  } catch (error) {
    handleFirestoreError(error, OperationType.UPDATE, path);
  }
}

// --- Admin Member Management Operations ---

export async function fetchAllMembersForAdmin(): Promise<MemberProfile[]> {
  const path = 'users';
  try {
    const q = query(collection(db, 'users'), orderBy('createdAt', 'desc'), limit(250));
    const snap = await getDocs(q);
    return snap.docs.map((d) => d.data() as MemberProfile);
  } catch (error) {
    handleFirestoreError(error, OperationType.LIST, path);
  }
}

export async function updateMemberStatusByAdmin(
  uid: string,
  membershipStatus: MembershipStatus
): Promise<void> {
  const path = `users/${uid}`;
  try {
    await updateDoc(doc(db, 'users', uid), {
      membershipStatus,
      updatedAt: serverTimestamp(),
    });
  } catch (error) {
    handleFirestoreError(error, OperationType.UPDATE, path);
  }
}

// --- Contact Inquiries ---

export async function submitContactInquiry(input: {
  senderName: string;
  senderEmail: string;
  topic: ContactTopic;
  message: string;
}): Promise<string> {
  const path = 'contactMessages';
  try {
    const ref = await addDoc(collection(db, 'contactMessages'), {
      senderName: input.senderName.trim().slice(0, 100),
      senderEmail: input.senderEmail.trim().slice(0, 140),
      topic: input.topic,
      message: input.message.trim().slice(0, 1500),
      status: 'new',
      createdAt: serverTimestamp(),
    });
    return ref.id;
  } catch (error) {
    handleFirestoreError(error, OperationType.CREATE, path);
  }
}

export async function fetchContactMessagesForAdmin(): Promise<ContactMessageRecord[]> {
  const path = 'contactMessages';
  try {
    const q = query(collection(db, 'contactMessages'), orderBy('createdAt', 'desc'), limit(100));
    const snap = await getDocs(q);
    return snap.docs.map((d) => ({
      id: d.id,
      ...(d.data() as Omit<ContactMessageRecord, 'id'>),
    }));
  } catch (error) {
    handleFirestoreError(error, OperationType.LIST, path);
  }
}

export async function updateContactMessageStatus(
  id: string,
  status: ContactStatus
): Promise<void> {
  const path = `contactMessages/${id}`;
  try {
    await updateDoc(doc(db, 'contactMessages', id), { status });
  } catch (error) {
    handleFirestoreError(error, OperationType.UPDATE, path);
  }
}

// --- Public Community Collections (with graceful fallback to local initial data if unseeded) ---

export async function fetchPublicEvents(): Promise<CommunityEvent[]> {
  try {
    const q = query(collection(db, 'events'), orderBy('orderIndex', 'asc'), limit(30));
    const snap = await getDocs(q);
    if (snap.empty) return INITIAL_EVENTS_DATA;
    return snap.docs.map((d) => ({
      id: d.id,
      ...(d.data() as Omit<CommunityEvent, 'id'>),
    }));
  } catch {
    return INITIAL_EVENTS_DATA;
  }
}

export async function fetchPublicProjects(): Promise<CommunityProject[]> {
  try {
    const q = query(collection(db, 'projects'), orderBy('orderIndex', 'asc'), limit(20));
    const snap = await getDocs(q);
    if (snap.empty) return INITIAL_PROJECTS_DATA;
    return snap.docs.map((d) => ({
      id: d.id,
      ...(d.data() as Omit<CommunityProject, 'id'>),
    }));
  } catch {
    return INITIAL_PROJECTS_DATA;
  }
}

export async function fetchPublicTeam(): Promise<TeamMemberSlot[]> {
  try {
    const q = query(collection(db, 'teamMembers'), orderBy('orderIndex', 'asc'), limit(30));
    const snap = await getDocs(q);
    if (snap.empty) return INITIAL_TEAM_DATA;
    return snap.docs.map((d) => ({
      id: d.id,
      ...(d.data() as Omit<TeamMemberSlot, 'id'>),
    }));
  } catch {
    return INITIAL_TEAM_DATA;
  }
}

export async function fetchPublicMetrics(): Promise<CommunityMetric[]> {
  try {
    const q = query(collection(db, 'communityMetrics'), orderBy('orderIndex', 'asc'), limit(10));
    const snap = await getDocs(q);
    if (snap.empty) return INITIAL_METRICS_DATA;
    return snap.docs.map((d) => ({
      id: d.id,
      ...(d.data() as Omit<CommunityMetric, 'id'>),
    }));
  } catch {
    return INITIAL_METRICS_DATA;
  }
}

// --- Admin CMS Operations ---

export async function seedInitialCmsCollections(): Promise<void> {
  const batch = writeBatch(db);

  INITIAL_EVENTS_DATA.forEach((ev) => {
    const { id, ...rest } = ev;
    batch.set(doc(db, 'events', id), {
      ...rest,
      createdAt: serverTimestamp(),
      updatedAt: serverTimestamp(),
    });
  });

  INITIAL_PROJECTS_DATA.forEach((proj) => {
    const { id, ...rest } = proj;
    batch.set(doc(db, 'projects', id), {
      ...rest,
      createdAt: serverTimestamp(),
      updatedAt: serverTimestamp(),
    });
  });

  INITIAL_TEAM_DATA.forEach((member) => {
    const { id, name, role, tier, domain, bio, isPlaceholder, orderIndex } = member;
    batch.set(doc(db, 'teamMembers', id), {
      name,
      role,
      tier,
      domain,
      bio,
      isPlaceholder,
      orderIndex,
      createdAt: serverTimestamp(),
      updatedAt: serverTimestamp(),
    });
  });

  INITIAL_METRICS_DATA.forEach((metric) => {
    const { id, ...rest } = metric;
    batch.set(doc(db, 'communityMetrics', id), {
      ...rest,
      updatedAt: serverTimestamp(),
    });
  });

  try {
    await batch.commit();
  } catch (error) {
    handleFirestoreError(error, OperationType.WRITE, 'cms-seed');
  }
}

export async function upsertEventByAdmin(
  eventId: string,
  data: Omit<CommunityEvent, 'id'>,
  isNew: boolean
): Promise<void> {
  const path = `events/${eventId}`;
  try {
    if (isNew) {
      await setDoc(doc(db, 'events', eventId), {
        ...data,
        createdAt: serverTimestamp(),
        updatedAt: serverTimestamp(),
      });
    } else {
      await updateDoc(doc(db, 'events', eventId), {
        ...data,
        updatedAt: serverTimestamp(),
      });
    }
  } catch (error) {
    handleFirestoreError(error, OperationType.WRITE, path);
  }
}

export async function deleteEventByAdmin(eventId: string): Promise<void> {
  const path = `events/${eventId}`;
  try {
    await deleteDoc(doc(db, 'events', eventId));
  } catch (error) {
    handleFirestoreError(error, OperationType.DELETE, path);
  }
}

export async function updateMetricByAdmin(
  metricId: string,
  data: Omit<CommunityMetric, 'id'>
): Promise<void> {
  const path = `communityMetrics/${metricId}`;
  try {
    await setDoc(doc(db, 'communityMetrics', metricId), {
      ...data,
      updatedAt: serverTimestamp(),
    });
  } catch (error) {
    handleFirestoreError(error, OperationType.WRITE, path);
  }
}
