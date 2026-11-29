import React, { useState } from 'react';
import {
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
} from 'firebase/auth';
import { doc, setDoc } from 'firebase/firestore';
import { auth, db } from '../firebase';
import type { UserRole } from '../types';

export const AuthPage: React.FC = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [name, setName] = useState('');
  const [isRegister, setIsRegister] = useState(false);
  const [role, setRole] = useState<UserRole>('customer');
  const [error, setError] = useState('');
  const [busy, setBusy] = useState(false);

  const submit = async () => {
    setError('');
    setBusy(true);
    try {
      if (isRegister) {
        const credential = await createUserWithEmailAndPassword(auth, email.trim(), password);
        await setDoc(doc(db, 'users', credential.user.uid), {
          uid: credential.user.uid,
          name: name.trim(),
          email: email.trim(),
          role,
          city: 'Delhi',
          accountStatus: 'active',
        });
      } else {
        await signInWithEmailAndPassword(auth, email.trim(), password);
      }
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Login/Register failed');
    } finally {
      setBusy(false);
    }
  };

  return (
    <main className="min-h-screen grid place-items-center p-4">
      <section className="w-full max-w-sm bg-white p-6 rounded-xl space-y-3">
        <h1 className="font-bold">X NEX Services</h1>
        {isRegister && (
          <input placeholder="Name" value={name} onChange={(event) => setName(event.target.value)} />
        )}
        <input placeholder="Email" type="email" value={email} onChange={(event) => setEmail(event.target.value)} />
        <input placeholder="Password" type="password" value={password} onChange={(event) => setPassword(event.target.value)} />
        {isRegister && (
          <select value={role} onChange={(event) => setRole(event.target.value as UserRole)}>
            <option value="customer">Customer</option>
            <option value="provider">Karigar</option>
          </select>
        )}
        {error && <p className="text-red-600 text-sm">{error}</p>}
        <button type="button" disabled={busy} onClick={() => void submit()}>
          {busy ? 'Please wait…' : isRegister ? 'Register' : 'Login'}
        </button>
        <button type="button" onClick={() => setIsRegister((value) => !value)}>
          {isRegister ? 'Switch to login' : 'Create account'}
        </button>
      </section>
    </main>
  );
};
