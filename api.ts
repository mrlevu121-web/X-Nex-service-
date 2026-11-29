import {
  addDoc,
  collection,
  doc,
  getDocs,
  query,
  updateDoc,
  where,
} from 'firebase/firestore';
import { getDownloadURL, ref, uploadBytes } from 'firebase/storage';
import { httpsCallable } from 'firebase/functions';
import { db, functions, storage } from '../firebase';

export async function uploadImageFile(file: File, path: string): Promise<string> {
  const imageRef = ref(storage, `${path}/${Date.now()}-${file.name}`);
  await uploadBytes(imageRef, file);
  return getDownloadURL(imageRef);
}

export const sendNotification = (uid: string, title: string, body: string) =>
  addDoc(collection(db, 'notifications'), { uid, title, body, read: false });

export async function fetchActiveProviders(city: string) {
  const snapshot = await getDocs(
    query(collection(db, 'providers'), where('city', '==', city)),
  );
  return snapshot.docs.map((item) => ({ uid: item.id, ...item.data() }));
}

export const createJobRequest = (data: Record<string, unknown>) =>
  addDoc(collection(db, 'jobRequests'), {
    ...data,
    createdAt: Date.now(),
    status: 'open',
  });

export const submitQuotation = (data: Record<string, unknown>) =>
  addDoc(collection(db, 'quotations'), { ...data, createdAt: Date.now() });

export const acceptQuotationAndBook = (data: Record<string, unknown>) =>
  addDoc(collection(db, 'bookings'), {
    ...data,
    status: 'requested',
    createdAt: Date.now(),
  });

export const createDirectBooking = acceptQuotationAndBook;

export const submitVerificationWork = (data: Record<string, unknown>) =>
  addDoc(collection(db, 'verifications'), { ...data, status: 'pending' });

export const submitComplaint = (data: Record<string, unknown>) =>
  addDoc(collection(db, 'complaints'), { ...data, status: 'open' });

export const blockUserAccount = (uid: string) =>
  updateDoc(doc(db, 'users', uid), { accountStatus: 'blocked' });

export async function ensureChatRoom(firstUid: string, secondUid: string) {
  const snapshot = await getDocs(
    query(
      collection(db, 'chats'),
      where('members', 'array-contains', firstUid),
    ),
  );
  const existing = snapshot.docs.find((item) =>
    (item.data().members as string[] | undefined)?.includes(secondUid),
  );
  if (existing) return existing.id;

  const created = await addDoc(collection(db, 'chats'), {
    members: [firstUid, secondUid],
  });
  return created.id;
}

export async function fetchProviderPayments(uid: string) {
  const snapshot = await getDocs(
    query(collection(db, 'payments'), where('providerId', '==', uid)),
  );
  return snapshot.docs.map((item) => ({ id: item.id, ...item.data() }));
}

const call = (name: string) => (data: unknown) =>
  httpsCallable(functions, name)(data).then((result) => result.data);

export const callSubmitUpiPaymentClaim = call('submitUpiPaymentClaim');
export const callCancelSubscription = call('cancelKarigarSubscription');
export const callDeleteMyAccount = call('deleteMyAccount');
export const callAdminVerifyUpiPayment = call('adminVerifyUpiPayment');
export const callAdminManualRenewSubscription = call('adminManualRenewSubscription');
export const callAdminMarkPaymentRefunded = call('adminMarkPaymentRefunded');
export const callSubmitProviderReview = call('submitProviderReview');
export const callAdminDeleteReview = call('adminDeleteReview');
export const callAdminReviewVerification = call('adminReviewVerification');
export const callAdminToggleVerifiedBadge = call('adminToggleVerifiedBadge');
export const callAdminUpdateAccountStatus = call('adminUpdateAccountStatus');
export const callAdminManageBooking = call('adminManageBooking');
export const callAdminUpdateSettings = call('adminUpdateSettings');
