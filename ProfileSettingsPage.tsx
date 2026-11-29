import React from 'react';
import { useApp } from '../../contexts/AppContext';

export const ProfileSettingsPage: React.FC = () => {
  const { appUser, logout } = useApp();

  return (
    <section className="p-5 pb-24">
      <h2 className="font-bold">Profile</h2>
      <p>{appUser?.name ?? 'User'}</p>
      <button type="button" onClick={() => void logout()}>
        Logout
      </button>
    </section>
  );
};
