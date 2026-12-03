import React, { useState, useEffect } from 'react';
import {
  ArrowRight,
  ArrowLeft,
  Eye,
  EyeOff,
  Lock,
  Mail,
  User,
  CheckCircle2,
  Sparkles,
  KeyRound
} from 'lucide-react';
import { useShop } from '../context/ShopContext';

export const AuthPage = ({ mode }) => {
  const { navigateTo, login, signup } = useShop();

  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  // Login State
  const [loginEmail, setLoginEmail] = useState('');
  const [loginPassword, setLoginPassword] = useState('');

  // Signup State
  const [firstName, setFirstName] = useState('');
  const [lastName, setLastName] = useState('');
  const [signupEmail, setSignupEmail] = useState('');
  const [signupPassword, setSignupPassword] = useState('');
  const [signupConfirm, setSignupConfirm] = useState('');
  const [acceptedPolicies, setAcceptedPolicies] = useState(false);

  // Forgot / Reset Password States
  const [forgotEmail, setForgotEmail] = useState('');
  const [resetSent, setResetSent] = useState(false);
  const [newPassword, setNewPassword] = useState('');
  const [confirmNewPassword, setConfirmNewPassword] = useState('');
  const [resetSuccess, setResetSuccess] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');

  useEffect(() => {
    setErrorMsg('');
    setResetSent(false);
    setResetSuccess(false);
    setShowPassword(false);
    setShowConfirmPassword(false);
  }, [mode]);

  const handleLoginSubmit = async (e) => {
    e.preventDefault();
    setErrorMsg('');
    if (!loginEmail || !loginPassword) {
      setErrorMsg('Please enter both your email and password.');
      return;
    }
    const res = await login(loginEmail, loginPassword);
    if (res && !res.ok) {
      setErrorMsg(res.error || 'Invalid email or password.');
    }
  };

  const handleSignupSubmit = async (e) => {
    e.preventDefault();
    setErrorMsg('');
    if (signupPassword.length < 8) {
      setErrorMsg('Password must be at least 8 characters.');
      return;
    }
    if (signupPassword !== signupConfirm) {
      setErrorMsg('Passwords do not match.');
      return;
    }
    if (!acceptedPolicies) {
      setErrorMsg('Please agree to the Terms & Conditions and Privacy Policy to continue.');
      return;
    }
    const res = await signup({ firstName, lastName, email: signupEmail, password: signupPassword });
    if (res && !res.ok) {
      setErrorMsg(res.error || 'Unable to create account.');
    }
  };

  const handleForgotSubmit = (e) => {
    e.preventDefault();
    setErrorMsg('');
    if (!forgotEmail) {
      setErrorMsg('Please enter your account email address.');
      return;
    }
    setResetSent(true);
  };

  const handleResetSubmit = (e) => {
    e.preventDefault();
    setErrorMsg('');
    if (newPassword.length < 6) {
      setErrorMsg('New password must be at least 6 characters.');
      return;
    }
    if (newPassword !== confirmNewPassword) {
      setErrorMsg('Passwords do not match.');
      return;
    }
    setResetSuccess(true);
  };

  return (
    <div className="min-h-[calc(100vh-8rem)] py-4 sm:py-6 w-full max-w-[1920px] mx-auto px-4 sm:px-6 lg:px-8 xl:px-10 2xl:px-12 flex items-center">
      <div className="w-full bg-white rounded-3xl border border-[#E8E8E4] overflow-hidden grid grid-cols-1 lg:grid-cols-12 shadow-xl shadow-black/5">
        
        {/* LEFT COLUMN: Editorial Visual (6 cols on desktop) */}
        <div className="hidden lg:flex lg:col-span-6 relative bg-black text-white min-h-[540px] flex-col justify-between p-10">
          <img
            src="https://images.unsplash.com/photo-1509631179647-0177331693ae?auto=format&fit=crop&w=1200&q=85"
            alt="Grompy Private Salon"
            className="absolute inset-0 w-full h-full object-cover object-center filter brightness-75"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/30 to-black/40" />

          <div className="relative z-10 flex items-center justify-between">
            <span className="font-display text-2xl tracking-[0.2em]">GROMPY</span>
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/15 backdrop-blur-md text-[10px] font-mono uppercase tracking-wider">
              <Sparkles size={11} className="text-[#C8A45D]" />
              <span>Private Patron Portal</span>
            </span>
          </div>

          <div className="relative z-10 max-w-md">
            <h2 className="font-display text-3xl font-normal leading-tight">
              Access Your Orders, Saved Pieces &amp; Private Capsule Drops.
            </h2>
            <p className="text-xs text-neutral-300 mt-2 leading-relaxed">
              Manage your wardrobe archive, track active doorstep deliveries, and enjoy complimentary priority express shipping.
            </p>
          </div>
        </div>

        {/* RIGHT COLUMN: Dynamic Auth Form (6 cols) */}
        <div className="lg:col-span-6 p-6 sm:p-10 xl:p-14 flex flex-col justify-center">
          <div className="max-w-md w-full mx-auto">

            {/* Error Alert */}
            {errorMsg && (
              <div className="mb-4 p-3 rounded-xl bg-red-50 border border-red-200 text-xs text-red-700 font-medium">
                {errorMsg}
              </div>
            )}

            {/* 1. LOGIN VIEW */}
            {mode === 'login' && (
              <div className="animate-fade-up">
                <span className="text-[10px] font-mono uppercase tracking-[0.2em] text-[#C8A45D] font-bold block mb-1">
                  Welcome Back
                </span>
                <h1 className="font-display text-3xl font-normal text-[#0B0B0B]">
                  Sign In to Your Account
                </h1>
                <p className="text-xs text-neutral-500 mt-1 mb-6">
                  Enter your credentials to view your orders and saved wardrobe.
                </p>

                <form onSubmit={handleLoginSubmit} className="space-y-4">
                  <div>
                    <label className="block text-[11px] font-mono uppercase tracking-wider text-neutral-500 mb-1.5">
                      Email Address
                    </label>
                    <div className="relative">
                      <Mail size={15} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-neutral-400" />
                      <input
                        type="email"
                        required
                        value={loginEmail}
                        onChange={(e) => setLoginEmail(e.target.value)}
                        placeholder="you@example.com"
                        className="w-full h-11 pl-10 pr-4 bg-[#FAF9F6] border border-[#E5E4DE] rounded-xl text-xs sm:text-sm text-neutral-900 focus:outline-none focus:border-black"
                      />
                    </div>
                  </div>

                  <div>
                    <div className="flex items-center justify-between mb-1.5">
                      <label className="block text-[11px] font-mono uppercase tracking-wider text-neutral-500">
                        Password
                      </label>
                      <button
                        type="button"
                        onClick={() => navigateTo('forgot-password')}
                        className="text-xs font-medium text-neutral-700 hover:text-black underline underline-offset-4"
                      >
                        Forgot password?
                      </button>
                    </div>
                    <div className="relative">
                      <Lock size={15} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-neutral-400" />
                      <input
                        type={showPassword ? 'text' : 'password'}
                        required
                        value={loginPassword}
                        onChange={(e) => setLoginPassword(e.target.value)}
                        placeholder="••••••••"
                        className="w-full h-11 pl-10 pr-10 bg-[#FAF9F6] border border-[#E5E4DE] rounded-xl text-xs sm:text-sm text-neutral-900 focus:outline-none focus:border-black"
                      />
                      <button
                        type="button"
                        onClick={() => setShowPassword(!showPassword)}
                        className="absolute right-3 top-1/2 -translate-y-1/2 text-neutral-400 hover:text-black"
                        aria-label="Toggle password visibility"
                      >
                        {showPassword ? <EyeOff size={15} /> : <Eye size={15} />}
                      </button>
                    </div>
                  </div>

                  <button
                    type="submit"
                    className="w-full h-12 bg-black text-white text-xs font-semibold uppercase tracking-wider rounded-xl hover:bg-neutral-800 transition-colors flex items-center justify-center gap-2 mt-2"
                  >
                    <span>Sign In</span>
                    <ArrowRight size={14} />
                  </button>
                </form>

                <p className="text-xs text-neutral-600 text-center mt-6">
                  New to Grompy?{' '}
                  <button
                    type="button"
                    onClick={() => navigateTo('signup')}
                    className="font-semibold text-black underline underline-offset-4"
                  >
                    Create an Account
                  </button>
                </p>
              </div>
            )}

            {/* 2. SIGN UP VIEW */}
            {mode === 'signup' && (
              <div className="animate-fade-up">
                <span className="text-[10px] font-mono uppercase tracking-[0.2em] text-[#C8A45D] font-bold block mb-1">
                  Join The Atelier
                </span>
                <h1 className="font-display text-3xl font-normal text-[#0B0B0B]">
                  Create Your Account
                </h1>
                <p className="text-xs text-neutral-500 mt-1 mb-6">
                  Enjoy faster checkout, order tracking, and early access to seasonal drops.
                </p>

                <form onSubmit={handleSignupSubmit} className="space-y-3.5">
                  <div className="grid grid-cols-2 gap-3">
                    <div>
                      <label className="block text-[11px] font-mono uppercase tracking-wider text-neutral-500 mb-1">
                        First Name
                      </label>
                      <div className="relative">
                        <User size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-neutral-400" />
                        <input
                          type="text"
                          required
                          value={firstName}
                          onChange={(e) => setFirstName(e.target.value)}
                          placeholder="Alexander"
                          className="w-full h-10 pl-9 pr-3 bg-[#FAF9F6] border border-[#E5E4DE] rounded-xl text-xs text-neutral-900 focus:outline-none focus:border-black"
                        />
                      </div>
                    </div>

                    <div>
                      <label className="block text-[11px] font-mono uppercase tracking-wider text-neutral-500 mb-1">
                        Last Name
                      </label>
                      <input
                        type="text"
                        required
                        value={lastName}
                        onChange={(e) => setLastName(e.target.value)}
                        placeholder="Vane"
                        className="w-full h-10 px-3 bg-[#FAF9F6] border border-[#E5E4DE] rounded-xl text-xs text-neutral-900 focus:outline-none focus:border-black"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-[11px] font-mono uppercase tracking-wider text-neutral-500 mb-1">
                      Email Address
                    </label>
                    <div className="relative">
                      <Mail size={14} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-neutral-400" />
                      <input
                        type="email"
                        required
                        value={signupEmail}
                        onChange={(e) => setSignupEmail(e.target.value)}
                        placeholder="you@example.com"
                        className="w-full h-10 pl-10 pr-3 bg-[#FAF9F6] border border-[#E5E4DE] rounded-xl text-xs text-neutral-900 focus:outline-none focus:border-black"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-[11px] font-mono uppercase tracking-wider text-neutral-500 mb-1">
                      Password
                    </label>
                    <div className="relative">
                      <Lock size={14} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-neutral-400" />
                      <input
                        type={showPassword ? 'text' : 'password'}
                        required
                        value={signupPassword}
                        onChange={(e) => setSignupPassword(e.target.value)}
                        placeholder="At least 6 characters"
                        className="w-full h-10 pl-10 pr-10 bg-[#FAF9F6] border border-[#E5E4DE] rounded-xl text-xs text-neutral-900 focus:outline-none focus:border-black"
                      />
                      <button
                        type="button"
                        onClick={() => setShowPassword(!showPassword)}
                        className="absolute right-3 top-1/2 -translate-y-1/2 text-neutral-400 hover:text-black"
                      >
                        {showPassword ? <EyeOff size={14} /> : <Eye size={14} />}
                      </button>
                    </div>
                  </div>

                  <div>
                    <label className="block text-[11px] font-mono uppercase tracking-wider text-neutral-500 mb-1">
                      Confirm Password
                    </label>
                    <div className="relative">
                      <Lock size={14} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-neutral-400" />
                      <input
                        type={showConfirmPassword ? 'text' : 'password'}
                        required
                        value={signupConfirm}
                        onChange={(e) => setSignupConfirm(e.target.value)}
                        placeholder="Re-enter password"
                        className="w-full h-10 pl-10 pr-10 bg-[#FAF9F6] border border-[#E5E4DE] rounded-xl text-xs text-neutral-900 focus:outline-none focus:border-black"
                      />
                      <button
                        type="button"
                        onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                        className="absolute right-3 top-1/2 -translate-y-1/2 text-neutral-400 hover:text-black"
                      >
                        {showConfirmPassword ? <EyeOff size={14} /> : <Eye size={14} />}
                      </button>
                    </div>
                  </div>

                  {/* Terms & Privacy Agreement Checkbox */}
                  <label className="flex items-start gap-2.5 pt-1 cursor-pointer select-none">
                    <input
                      type="checkbox"
                      checked={acceptedPolicies}
                      onChange={(e) => setAcceptedPolicies(e.target.checked)}
                      className="mt-0.5 h-4 w-4 rounded border-neutral-300 accent-black cursor-pointer shrink-0"
                    />
                    <span className="text-xs text-neutral-600 leading-relaxed">
                      I agree to the{' '}
                      <button
                        type="button"
                        onClick={() => navigateTo('terms')}
                        className="font-semibold text-black underline underline-offset-2 hover:text-neutral-700"
                      >
                        Terms &amp; Conditions
                      </button>{' '}
                      and{' '}
                      <button
                        type="button"
                        onClick={() => navigateTo('privacy')}
                        className="font-semibold text-black underline underline-offset-2 hover:text-neutral-700"
                      >
                        Privacy Policy
                      </button>
                      .
                    </span>
                  </label>

                  <button
                    type="submit"
                    className="w-full h-12 bg-black text-white text-xs font-semibold uppercase tracking-wider rounded-xl hover:bg-neutral-800 transition-colors flex items-center justify-center gap-2 mt-2"
                  >
                    <span>Create Account</span>
                    <ArrowRight size={14} />
                  </button>
                </form>

                <p className="text-xs text-neutral-600 text-center mt-5">
                  Already have an account?{' '}
                  <button
                    type="button"
                    onClick={() => navigateTo('login')}
                    className="font-semibold text-black underline underline-offset-4"
                  >
                    Sign In
                  </button>
                </p>
              </div>
            )}

            {/* 3. FORGOT PASSWORD VIEW */}
            {mode === 'forgot-password' && (
              <div className="animate-fade-up">
                <button
                  type="button"
                  onClick={() => navigateTo('login')}
                  className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-neutral-600 hover:text-black mb-4"
                >
                  <ArrowLeft size={13} />
                  <span>Back to Sign In</span>
                </button>

                <span className="text-[10px] font-mono uppercase tracking-[0.2em] text-[#C8A45D] font-bold block mb-1">
                  Account Recovery
                </span>
                <h1 className="font-display text-3xl font-normal text-[#0B0B0B]">
                  Forgot Password
                </h1>
                <p className="text-xs text-neutral-500 mt-1 mb-6">
                  Enter the email address linked to your account and we&apos;ll send a secure reset link.
                </p>

                {!resetSent ? (
                  <form onSubmit={handleForgotSubmit} className="space-y-4">
                    <div>
                      <label className="block text-[11px] font-mono uppercase tracking-wider text-neutral-500 mb-1.5">
                        Email Address
                      </label>
                      <div className="relative">
                        <Mail size={15} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-neutral-400" />
                        <input
                          type="email"
                          required
                          value={forgotEmail}
                          onChange={(e) => setForgotEmail(e.target.value)}
                          placeholder="you@example.com"
                          className="w-full h-11 pl-10 pr-4 bg-[#FAF9F6] border border-[#E5E4DE] rounded-xl text-xs sm:text-sm text-neutral-900 focus:outline-none focus:border-black"
                        />
                      </div>
                    </div>

                    <button
                      type="submit"
                      className="w-full h-12 bg-black text-white text-xs font-semibold uppercase tracking-wider rounded-xl hover:bg-neutral-800 transition-colors flex items-center justify-center gap-2"
                    >
                      <span>Send Reset Link</span>
                      <ArrowRight size={14} />
                    </button>
                  </form>
                ) : (
                  <div className="bg-[#FAF9F6] border border-[#E8E8E4] rounded-2xl p-5 space-y-4">
                    <div className="flex items-start gap-3">
                      <CheckCircle2 size={20} className="text-emerald-600 shrink-0 mt-0.5" />
                      <div>
                        <h3 className="text-sm font-semibold text-neutral-900">Reset Link Sent</h3>
                        <p className="text-xs text-neutral-600 mt-1 leading-relaxed">
                          We sent password reset instructions to <strong>{forgotEmail}</strong>.
                        </p>
                      </div>
                    </div>

                    <button
                      type="button"
                      onClick={() => navigateTo('reset-password')}
                      className="w-full h-11 bg-black text-white text-xs font-semibold uppercase tracking-wider rounded-xl hover:bg-neutral-800 transition-colors flex items-center justify-center gap-2"
                    >
                      <KeyRound size={14} />
                      <span>Proceed to Reset Password</span>
                    </button>
                  </div>
                )}
              </div>
            )}

            {/* 4. RESET PASSWORD VIEW */}
            {mode === 'reset-password' && (
              <div className="animate-fade-up">
                <span className="text-[10px] font-mono uppercase tracking-[0.2em] text-[#C8A45D] font-bold block mb-1">
                  Security Update
                </span>
                <h1 className="font-display text-3xl font-normal text-[#0B0B0B]">
                  Reset Your Password
                </h1>
                <p className="text-xs text-neutral-500 mt-1 mb-6">
                  Choose a strong new password for your Grompy account.
                </p>

                {!resetSuccess ? (
                  <form onSubmit={handleResetSubmit} className="space-y-4">
                    <div>
                      <label className="block text-[11px] font-mono uppercase tracking-wider text-neutral-500 mb-1.5">
                        New Password
                      </label>
                      <div className="relative">
                        <Lock size={15} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-neutral-400" />
                        <input
                          type={showPassword ? 'text' : 'password'}
                          required
                          value={newPassword}
                          onChange={(e) => setNewPassword(e.target.value)}
                          placeholder="At least 6 characters"
                          className="w-full h-11 pl-10 pr-10 bg-[#FAF9F6] border border-[#E5E4DE] rounded-xl text-xs sm:text-sm text-neutral-900 focus:outline-none focus:border-black"
                        />
                        <button
                          type="button"
                          onClick={() => setShowPassword(!showPassword)}
                          className="absolute right-3 top-1/2 -translate-y-1/2 text-neutral-400 hover:text-black"
                        >
                          {showPassword ? <EyeOff size={15} /> : <Eye size={15} />}
                        </button>
                      </div>
                    </div>

                    <div>
                      <label className="block text-[11px] font-mono uppercase tracking-wider text-neutral-500 mb-1.5">
                        Confirm New Password
                      </label>
                      <div className="relative">
                        <Lock size={15} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-neutral-400" />
                        <input
                          type={showConfirmPassword ? 'text' : 'password'}
                          required
                          value={confirmNewPassword}
                          onChange={(e) => setConfirmNewPassword(e.target.value)}
                          placeholder="Re-enter new password"
                          className="w-full h-11 pl-10 pr-10 bg-[#FAF9F6] border border-[#E5E4DE] rounded-xl text-xs sm:text-sm text-neutral-900 focus:outline-none focus:border-black"
                        />
                        <button
                          type="button"
                          onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                          className="absolute right-3 top-1/2 -translate-y-1/2 text-neutral-400 hover:text-black"
                        >
                          {showConfirmPassword ? <EyeOff size={15} /> : <Eye size={15} />}
                        </button>
                      </div>
                    </div>

                    <button
                      type="submit"
                      className="w-full h-12 bg-black text-white text-xs font-semibold uppercase tracking-wider rounded-xl hover:bg-neutral-800 transition-colors flex items-center justify-center gap-2"
                    >
                      <span>Update Password</span>
                      <ArrowRight size={14} />
                    </button>
                  </form>
                ) : (
                  <div className="bg-[#FAF9F6] border border-[#E8E8E4] rounded-2xl p-5 space-y-4">
                    <div className="flex items-start gap-3">
                      <CheckCircle2 size={20} className="text-emerald-600 shrink-0 mt-0.5" />
                      <div>
                        <h3 className="text-sm font-semibold text-neutral-900">Password Updated</h3>
                        <p className="text-xs text-neutral-600 mt-1 leading-relaxed">
                          Your password has been reset successfully. You can now sign in with your new password.
                        </p>
                      </div>
                    </div>

                    <button
                      type="button"
                      onClick={() => navigateTo('login')}
                      className="w-full h-11 bg-black text-white text-xs font-semibold uppercase tracking-wider rounded-xl hover:bg-neutral-800 transition-colors flex items-center justify-center gap-2"
                    >
                      <span>Return to Sign In</span>
                      <ArrowRight size={14} />
                    </button>
                  </div>
                )}
              </div>
            )}

          </div>
        </div>

      </div>
    </div>
  );
};
