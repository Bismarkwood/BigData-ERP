'use client';

import React, { useState, useEffect } from 'react';
import Image from 'next/image';
import { useAuth } from '@/context/auth-context';
import styles from './LoginScreen.module.css';

export const LoginScreen: React.FC = () => {
  const { login, signup } = useAuth();
  const [isSignUp, setIsSignUp] = useState<boolean>(false);
  const [fullName, setFullName] = useState<string>('');
  const [phone, setPhone] = useState<string>('');
  const [email, setEmail] = useState<string>('');
  const [password, setPassword] = useState<string>('');
  const [showPassword, setShowPassword] = useState<boolean>(false);
  
  // Validation States
  const [emailError, setEmailError] = useState<string | null>(null);
  const [authError, setAuthError] = useState<string | null>(null);
  const [isSubmitted, setIsSubmitted] = useState<boolean>(false);
  const [isLoading, setIsLoading] = useState<boolean>(false);

  // Validate email on change if error already exists or when submitting
  useEffect(() => {
    if (isSubmitted || emailError) {
      if (!email.trim()) {
        setEmailError('Email required');
      } else if (!/\S+@\S+\.\S+/.test(email)) {
        setEmailError('Invalid email format');
      } else {
        setEmailError(null);
      }
    }
  }, [email, isSubmitted, emailError]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitted(true);
    setAuthError(null);

    let hasError = false;
    if (!email.trim()) {
      setEmailError('Email required');
      hasError = true;
    } else if (!/\S+@\S+\.\S+/.test(email)) {
      setEmailError('Invalid email format');
      hasError = true;
    }

    if (hasError) return;

    setIsLoading(true);
    
    let result;
    if (isSignUp) {
      result = await signup(fullName, email, phone, password);
    } else {
      result = await login(email, password);
    }
    
    if (!result.success && result.error) {
      setAuthError(result.error);
    }
    
    setIsLoading(false);
  };

  const handleBlurEmail = () => {
    if (!email.trim()) {
      setEmailError('Email required');
    }
  };

  const isFormValid = isSignUp 
    ? fullName.trim().length > 0 && email.trim().length > 0 && phone.trim().length > 0 && password.trim().length > 0
    : email.trim().length > 0 && password.trim().length > 0;

  return (
    <div className={styles.wrapper}>
      {/* Top background color mesh/gradient */}
      <div className={styles.topMesh} />

      <div className={styles.card}>
        {/* Company Logo */}
        <div className={styles.logoContainer}>
          <Image
            src="/logo.png"
            alt="BigData ERP Logo"
            className={styles.logo}
            width={150}
            height={150}
            priority
          />
        </div>

        <h1 className={styles.title}>{isSignUp ? 'Create an account' : 'Welcome back!'}</h1>
        <p className={styles.subtitle}>
          {isSignUp ? (
            <>Already have an account? <a href="#" className={styles.link} onClick={(e) => { e.preventDefault(); setIsSignUp(false); setAuthError(null); }}>Log in</a></>
          ) : (
            <>Don&apos;t have an account? <a href="#" className={styles.link} onClick={(e) => { e.preventDefault(); setIsSignUp(true); setAuthError(null); }}>Sign up</a></>
          )}
        </p>

        {authError && (
          <div style={{ marginBottom: '16px', padding: '10px', borderRadius: '6px', backgroundColor: '#fee2e2', color: '#b91c1c', fontSize: '14px', textAlign: 'center' }}>
            {authError}
          </div>
        )}

        {/* Login Form */}
        <form onSubmit={handleSubmit} className={styles.form}>
          {isSignUp && (
            <div className={styles.inputGroup}>
              <input
                type="text"
                name="fullName"
                className={styles.input}
                placeholder="Full name"
                value={fullName}
                onChange={(e) => setFullName(e.target.value)}
                disabled={isLoading}
              />
            </div>
          )}

          <div className={styles.inputGroup}>
            <input
              type="email"
              name="email"
              className={`${styles.input} ${emailError ? styles.inputInvalid : ''}`}
              placeholder={isSignUp ? "Email address" : "Work email"}
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              onBlur={handleBlurEmail}
              disabled={isLoading}
            />
            {emailError && <span className={styles.errorText}>{emailError}</span>}
          </div>

          {isSignUp && (
            <div className={styles.inputGroup}>
              <input
                type="tel"
                name="phone"
                className={styles.input}
                placeholder="Phone number"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                disabled={isLoading}
              />
            </div>
          )}

          <div className={styles.inputGroup}>
            <div className={styles.passwordWrapper}>
              <input
                type={showPassword ? 'text' : 'password'}
                name="password"
                className={styles.input}
                placeholder="Password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                disabled={isLoading}
              />
              <button
                type="button"
                className={styles.eyeBtn}
                onClick={() => setShowPassword(!showPassword)}
                tabIndex={-1}
              >
                {/* Eye Icon SVG */}
                {showPassword ? (
                  <svg fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24" width="20" height="20">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M3.98 8.223A10.477 10.477 0 0 0 1.934 12C3.226 16.338 7.244 19.5 12 19.5c.993 0 1.953-.138 2.863-.395M6.228 6.228A10.451 10.451 0 0 1 12 4.5c4.756 0 8.773 3.162 10.065 7.498a10.523 10.523 0 0 1-4.293 5.774M6.228 6.228 3 3m3.228 3.228 3.65 3.65m7.815 7.815 3 3m-3-3a3 3 0 0 0-4.243-4.243m0 0-3.65-3.65m0 0a3 3 0 0 0-4.243 4.243m4.242 4.242L9.88 9.88" />
                  </svg>
                ) : (
                  <svg fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24" width="20" height="20">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M2.036 12.322a1.012 1.012 0 0 1 0-.639C3.423 7.51 7.36 4.5 12 4.5c4.638 0 8.573 3.007 9.963 7.178.07.207.07.431 0 .639C20.577 16.49 16.64 19.5 12 19.5c-4.638 0-8.573-3.007-9.963-7.178z" />
                    <path strokeLinecap="round" strokeLinejoin="round" d="M15 12a3 3 0 1 1-6 0 3 3 0 0 1 6 0z" />
                  </svg>
                )}
              </button>
            </div>
          </div>

          <button
            type="submit"
            className={`${styles.submitBtn} ${isFormValid && !isLoading ? styles.submitBtnActive : ''}`}
            disabled={!isFormValid || isLoading}
          >
            {isLoading ? (
              <span className={styles.spinner}>
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3">
                  <circle cx="12" cy="12" r="10" strokeOpacity="0.25" />
                  <path d="M12 2C6.477 2 2 6.477 2 12" strokeLinecap="round" />
                </svg>
              </span>
            ) : (
              isSignUp ? 'Sign Up' : 'Log In'
            )}
          </button>
        </form>

        {/* Divider */}
        <div className={styles.divider}>
          <span className={styles.dividerText}>or</span>
        </div>

        {/* OAuth Buttons */}
        <div className={styles.socialContainer}>
          <button type="button" className={styles.socialBtn} onClick={() => alert("Google login not yet configured")}>
            {/* Google Colorful G Logo */}
            <svg className={styles.socialIcon} viewBox="0 0 24 24" width="20" height="20">
              <path
                d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"
                fill="#4285F4"
              />
              <path
                d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
                fill="#34A853"
              />
              <path
                d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.06H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.94l2.85-2.22-.03-.63z"
                fill="#FBBC05"
              />
              <path
                d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.06l3.66 2.84c.87-2.6 3.3-4.52 6.16-4.52z"
                fill="#EA4335"
              />
            </svg>
            Continue with Google
          </button>

          <button type="button" className={styles.socialBtn} onClick={() => alert("SSO login not yet configured")}>
            {/* Cloud/SSO Icon */}
            <svg className={styles.socialIcon} fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24" width="20" height="20">
              <path strokeLinecap="round" strokeLinejoin="round" d="M3 15a4 4 0 0 0 4 4h9a5 5 0 1 0-.1-9.999 5.002 5.002 0 1 0-9.78 2.096A4.001 4.001 0 0 0 3 15z" />
            </svg>
            Continue with SSO
          </button>
        </div>

        {!isSignUp && (
          <>
            <a href="#" className={styles.forgotLink}>Forgot Password?</a>
          </>
        )}
      </div>

      <div className={styles.footer}>
        <a href="#" className={styles.footerLink}>Need help?</a>
      </div>
    </div>
  );
};
