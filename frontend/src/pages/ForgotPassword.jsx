import React, { useState } from 'react';
import api from '../api/axios';

export default function ForgotPassword() {
  const [email, setEmail] = useState('');

  const send = async (e) => {
    e.preventDefault();
    try {
      await api.post('/auth/forgot-password', { email });
      alert('If the email exists, a password reset link was sent.');
    } catch (err) {
      alert(err.response?.data?.message || err.message);
    }
  };

  return (
    <div className="max-w-md mx-auto bg-white p-6 border rounded">
      <h2 className="text-2xl mb-4">Forgot password</h2>
      <form onSubmit={send} className="space-y-3">
        <input value={email} onChange={e => setEmail(e.target.value)} placeholder="Your email" className="w-full p-2 border rounded" />
        <button className="w-full p-2 bg-blue-600 text-white rounded">Send reset email</button>
      </form>
    </div>
  );
}
