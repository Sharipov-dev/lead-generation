import {
  createUserWithEmailAndPassword,
  GoogleAuthProvider,
  signInWithEmailAndPassword,
  signInWithPopup,
  signOut as firebaseSignOut,
  type UserCredential,
} from 'firebase/auth';
import { getClientAuth } from '@/services/firebase/client';
import { authErrorMessage } from '../lib/authErrorMessage';
import { clearSessionCookie, createSessionCookie } from './session.api';
import type { AuthResult, LoginCredentials } from '../model/types';

/** Client-side auth flows. Each one signs in with Firebase, then syncs the server session cookie. */
async function finishSignIn(credential: UserCredential): Promise<AuthResult> {
  const idToken = await credential.user.getIdToken();
  const redirectTo = await createSessionCookie(idToken);
  return { ok: true, redirectTo };
}

async function run(flow: () => Promise<UserCredential>): Promise<AuthResult> {
  try {
    return await finishSignIn(await flow());
  } catch (error) {
    return { ok: false, error: authErrorMessage(error) };
  }
}

export function signInWithEmail({ email, password }: LoginCredentials): Promise<AuthResult> {
  return run(() => signInWithEmailAndPassword(getClientAuth(), email, password));
}

export function signUpWithEmail({ email, password }: LoginCredentials): Promise<AuthResult> {
  return run(() => createUserWithEmailAndPassword(getClientAuth(), email, password));
}

export function signInWithGoogle(): Promise<AuthResult> {
  return run(() => signInWithPopup(getClientAuth(), new GoogleAuthProvider()));
}

export async function signOut(): Promise<void> {
  await Promise.all([firebaseSignOut(getClientAuth()), clearSessionCookie()]);
}
