import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'motion/react';
import { signInWithEmailAndPassword, createUserWithEmailAndPassword, signInWithPopup, GoogleAuthProvider, sendEmailVerification, signOut, sendPasswordResetEmail } from 'firebase/auth';
import { auth } from '../lib/firebase';

export default function AuthPage() {
  const [isSignUp, setIsSignUp] = useState(false);
  const [isVerificationSent, setIsVerificationSent] = useState(false);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState('');
  const navigate = useNavigate();

  const getErrorMessage = (error: any) => {
    console.error('Auth Error:', error.code, error.message);
    switch (error.code) {
      case 'auth/unauthorized-domain':
        return 'This domain is not authorized. Please check Firebase Console.';
      case 'auth/invalid-credential':
        return 'Invalid email or password.';
      case 'auth/email-already-in-use':
        return 'This email is already in use.';
      case 'auth/weak-password':
        return 'Password should be at least 6 characters.';
      case 'auth/user-not-found':
        return 'No account found with this email.';
      case 'auth/popup-closed-by-user':
        return 'The sign-in popup was closed before completion.';
      case 'auth/cancelled-popup-request':
        return 'Sign-in was cancelled. Please try again.';
      default:
        return 'Authentication failed. Please try again.';
    }
  };

  const handleAuth = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setIsLoading(true);
    try {
      if (isSignUp) {
        const userCredential = await createUserWithEmailAndPassword(auth, email, password);
        await sendEmailVerification(userCredential.user);
        await signOut(auth);
        setIsVerificationSent(true);
      } else {
        const userCredential = await signInWithEmailAndPassword(auth, email, password);
        if (!userCredential.user.emailVerified) {
          await signOut(auth);
          setError('Please verify your email before logging in.');
        } else {
          navigate('/');
        }
      }
    } catch (error: any) {
      setError(getErrorMessage(error));
    } finally {
      setIsLoading(false);
    }
  };

  const handleGoogleAuth = async () => {
    setError('');
    setIsLoading(true);
    try {
      const provider = new GoogleAuthProvider();
      await signInWithPopup(auth, provider);
      navigate('/');
    } catch (error: any) {
      setError(getErrorMessage(error));
    } finally {
      setIsLoading(false);
    }
  };

  const handleForgotPassword = async () => {
    if (!email) {
      setError('Please enter your email address first.');
      return;
    }
    try {
      await sendPasswordResetEmail(auth, email);
      alert('Password reset email sent. Please check your inbox.');
    } catch (error: any) {
      setError(getErrorMessage(error));
    }
  };

  if (isVerificationSent) {
    return (
      <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="max-w-md mx-auto px-6 py-16 text-center">
        <h2 className="text-3xl font-serif font-bold text-gray-900 mb-4">Check your email & verify</h2>
        <p className="text-gray-600 mb-8">We've sent a verification email to {email}. Please verify your email, then log in.</p>
        <button onClick={() => { setIsVerificationSent(false); setIsSignUp(false); }} className="bg-gray-900 text-white px-8 py-3 rounded font-medium hover:bg-gray-800">Log in</button>
      </motion.div>
    );
  }

  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="max-w-md mx-auto px-6 py-16">
      <h2 className="text-3xl font-serif font-bold text-gray-900 mb-8">{isSignUp ? 'Create Account' : 'Sign In'}</h2>
      {error && <p className="text-red-500 mb-4">{error}</p>}
      <form onSubmit={handleAuth} className="space-y-4">
        <input type="email" placeholder="Email" value={email} onChange={(e) => setEmail(e.target.value)} className="w-full p-3 border rounded" required disabled={isLoading} />
        <input type="password" placeholder="Password" value={password} onChange={(e) => setPassword(e.target.value)} className="w-full p-3 border rounded" required disabled={isLoading} />
        <button type="submit" className="w-full bg-gray-900 text-white p-3 rounded font-medium hover:bg-gray-800 disabled:opacity-50" disabled={isLoading}>{isLoading ? 'Processing...' : (isSignUp ? 'Sign Up' : 'Sign In')}</button>
      </form>
      <button onClick={handleGoogleAuth} className="w-full mt-4 bg-white border border-gray-300 p-3 rounded font-medium hover:bg-gray-50 disabled:opacity-50" disabled={isLoading}>Continue with Google</button>
      {!isSignUp && (
        <button onClick={handleForgotPassword} className="w-full mt-2 text-sm text-gray-600 hover:underline">
          Forgot password?
        </button>
      )}
      <button onClick={() => setIsSignUp(!isSignUp)} className="w-full mt-4 text-sm text-gray-600 hover:underline">
        {isSignUp ? 'Already have an account? Sign In' : 'Need an account? Sign Up'}
      </button>
    </motion.div>
  );
}
