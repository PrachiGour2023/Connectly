import React, { useState, useEffect } from 'react';
import {
    Eye,
    EyeOff,
    CheckCircle2,
    RotateCcw,
    Loader2,
    ArrowLeft,
} from 'lucide-react';
import { useParams } from 'react-router';

// ==========================================
// 1. BRAND HEADER COMPONENT
// ==========================================

const BrandHeader = ({ email }) => {
    return (
        <div className="flex flex-col items-center text-center mb-7">
            {/* Canopy Logo Row */}
            <div className="flex items-center gap-2.5 mb-5">
                <div className="w-10 h-10 rounded-xl bg-[#00662E] flex items-center justify-center shadow-xs">
                    {/* Simple white lightbulb/canopy SVG icon */}
                    <svg
                        width="22"
                        height="22"
                        viewBox="0 0 24 24"
                        fill="none"
                        xmlns="http://www.w3.org/2000/svg"
                        aria-hidden="true"
                    >
                        <circle cx="12" cy="12" r="8" stroke="white" strokeWidth="1.9" />
                        <path
                            d="M12 16.5V9.5M12 11.5C12 10.2 13.1 9.2 14.5 9.2"
                            stroke="white"
                            strokeWidth="1.9"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                        />
                    </svg>
                </div>
                <span className="text-[22px] font-bold tracking-tight text-[#111827]">
                    Canopy
                </span>
            </div>

            {/* Heading */}
            <h1 className="text-[26px] sm:text-[28px] font-bold tracking-tight text-[#111827] leading-tight">
                Set a new password
            </h1>

            {/* Subtitle */}
            <p className="mt-2.5 text-[14.5px] sm:text-[15px] text-[#526056] leading-relaxed max-w-[360px]">
                Choose a strong password for{' '}
                <span className="font-semibold text-[#111827]">{email}</span>.
            </p>
        </div>
    );
};

// ==========================================
// 2. TOAST NOTIFICATION COMPONENT
// ==========================================

const ToastNotification = ({ toast, onClose }) => {
    if (!toast) return null;

    return (
        <div
            role="status"
            aria-live="polite"
            className="fixed bottom-6 left-1/2 -translate-x-1/2 z-50 flex items-center gap-2.5 px-4 py-3 rounded-lg bg-[#111827] text-white text-[13.5px] font-medium shadow-lg border border-white/10 transition-all"
        >
            <ArrowLeft className="w-4 h-4 text-[#4ade80] shrink-0" />
            <span>{toast.message}</span>
            <button
                type="button"
                onClick={onClose}
                className="ml-2 text-white/60 hover:text-white text-xs font-semibold focus:outline-none cursor-pointer"
            >
                Dismiss
            </button>
        </div>
    );
};

// ==========================================
// 3. SET NEW PASSWORD CARD COMPONENT
// ==========================================

const SetNewPasswordCard = ({ onBackToSignIn }) => {
    const [newPassword, setNewPassword] = useState('');
    const [confirmPassword, setConfirmPassword] = useState('');
    const [showNewPassword, setShowNewPassword] = useState(false);
    const [showConfirmPassword, setShowConfirmPassword] = useState(false);
    const [submitted, setSubmitted] = useState(false);
    const [isLoading, setIsLoading] = useState(false);
    const [isSuccess, setIsSuccess] = useState(false);

    // Live validation checks
    const hasMinLength = newPassword.length >= 8;
    const hasNumberOrSymbol = /[0-9!@#$%^&*()_+\-=[\]{};':"\\|,.<>/?~`]/.test(
        newPassword
    );
    const isPasswordValid = hasMinLength && hasNumberOrSymbol;
    const passwordsMatch =
        confirmPassword.length > 0 && newPassword === confirmPassword;
    const showMismatchError =
        (confirmPassword.length > 0 || submitted) &&
        newPassword !== confirmPassword;

    const handleSubmit = (e) => {
        e.preventDefault();
        setSubmitted(true);

        if (!isPasswordValid || !passwordsMatch) {
            return;
        }

        setIsLoading(true);
        setTimeout(() => {
            setIsLoading(false);
            setIsSuccess(true);
        }, 900);
    };

    return (
        <div className="w-full max-w-md bg-[#FFFFFF] border border-[#E2E8DF] rounded-lg p-6 sm:p-8 shadow-[0_1px_2px_rgba(0,0,0,0.02)]">
            {!isSuccess ? (
                <form onSubmit={handleSubmit} className="space-y-5" noValidate>
                    {/* New password field */}
                    <div className="space-y-2">
                        <label
                            htmlFor="new-password"
                            className="block text-[13.5px] font-medium text-[#1f2937]"
                        >
                            New password
                        </label>
                        <div className="relative">
                            <input
                                id="new-password"
                                type={showNewPassword ? 'text' : 'password'}
                                value={newPassword}
                                onChange={(e) => setNewPassword(e.target.value)}
                                placeholder="Enter new password"
                                autoComplete="new-password"
                                className={`w-full h-[44px] pl-3.5 pr-11 rounded-md bg-[#F4F6F3] border text-[14.5px] text-[#111827] placeholder:text-[#6b7280] focus:outline-none focus:ring-2 transition-all ${submitted && !isPasswordValid
                                    ? 'border-rose-400 focus:ring-rose-200 focus:border-rose-500'
                                    : 'border-[#DCE2D9] focus:ring-[#00662E]/20 focus:border-[#00662E]'
                                    }`}
                            />
                            <button
                                type="button"
                                onClick={() => setShowNewPassword((prev) => !prev)}
                                aria-label={showNewPassword ? 'Hide password' : 'Show password'}
                                className="absolute right-0 top-0 h-[44px] w-11 flex items-center justify-center text-[#374151] hover:text-[#111827] focus:outline-none transition-colors cursor-pointer"
                            >
                                {showNewPassword ? (
                                    <EyeOff className="w-[18px] h-[18px] stroke-[1.8]" />
                                ) : (
                                    <Eye className="w-[18px] h-[18px] stroke-[1.8]" />
                                )}
                            </button>
                        </div>

                        {/* Live validation checklist */}
                        <ul className="space-y-1.5 pt-1" aria-live="polite">
                            <li className="flex items-center gap-2 text-[13px] transition-colors">
                                <CheckCircle2
                                    className={`w-4 h-4 shrink-0 transition-colors ${hasMinLength ? 'text-[#00662E]' : 'text-[#7c8a80]'
                                        }`}
                                />
                                <span
                                    className={
                                        hasMinLength
                                            ? 'text-[#00662E] font-medium'
                                            : 'text-[#526056]'
                                    }
                                >
                                    At least 8 characters
                                </span>
                            </li>
                            <li className="flex items-center gap-2 text-[13px] transition-colors">
                                <CheckCircle2
                                    className={`w-4 h-4 shrink-0 transition-colors ${hasNumberOrSymbol ? 'text-[#00662E]' : 'text-[#7c8a80]'
                                        }`}
                                />
                                <span
                                    className={
                                        hasNumberOrSymbol
                                            ? 'text-[#00662E] font-medium'
                                            : 'text-[#526056]'
                                    }
                                >
                                    Includes one number or symbol
                                </span>
                            </li>
                        </ul>
                    </div>

                    {/* Confirm new password field */}
                    <div className="space-y-2">
                        <label
                            htmlFor="confirm-password"
                            className="block text-[13.5px] font-medium text-[#1f2937]"
                        >
                            Confirm new password
                        </label>
                        <div className="relative">
                            <input
                                id="confirm-password"
                                type={showConfirmPassword ? 'text' : 'password'}
                                value={confirmPassword}
                                onChange={(e) => setConfirmPassword(e.target.value)}
                                placeholder="Re-enter new password"
                                autoComplete="new-password"
                                className={`w-full h-[44px] pl-3.5 pr-11 rounded-md bg-[#F4F6F3] border text-[14.5px] text-[#111827] placeholder:text-[#6b7280] focus:outline-none focus:ring-2 transition-all ${showMismatchError
                                    ? 'border-rose-400 focus:ring-rose-200 focus:border-rose-500'
                                    : 'border-[#DCE2D9] focus:ring-[#00662E]/20 focus:border-[#00662E]'
                                    }`}
                            />
                            <button
                                type="button"
                                onClick={() => setShowConfirmPassword((prev) => !prev)}
                                aria-label={
                                    showConfirmPassword ? 'Hide password' : 'Show password'
                                }
                                className="absolute right-0 top-0 h-[44px] w-11 flex items-center justify-center text-[#374151] hover:text-[#111827] focus:outline-none transition-colors cursor-pointer"
                            >
                                {showConfirmPassword ? (
                                    <EyeOff className="w-[18px] h-[18px] stroke-[1.8]" />
                                ) : (
                                    <Eye className="w-[18px] h-[18px] stroke-[1.8]" />
                                )}
                            </button>
                        </div>
                        {showMismatchError && (
                            <p className="text-[12.5px] text-rose-600 pt-0.5">
                                Passwords do not match.
                            </p>
                        )}
                    </div>

                    {/* Primary CTA button */}
                    <button
                        type="submit"
                        disabled={isLoading}
                        className="w-full h-[46px] mt-1 rounded-md bg-[#00662E] hover:bg-[#005225] active:scale-[0.99] text-white text-[14.5px] font-semibold flex items-center justify-center gap-2 transition-all disabled:opacity-75 cursor-pointer"
                    >
                        {isLoading ? (
                            <>
                                <Loader2 className="w-4 h-4 animate-spin" />
                                <span>Updating password...</span>
                            </>
                        ) : (
                            <>
                                <span>Update password</span>
                                <RotateCcw className="w-[17px] h-[17px] stroke-[2.2]" />
                            </>
                        )}
                    </button>
                </form>
            ) : (
                /* Confirmation View */
                <div className="text-center space-y-5 py-2">
                    <div className="mx-auto w-12 h-12 rounded-full bg-[#eaf4ed] border border-[#cde3d4] flex items-center justify-center">
                        <CheckCircle2 className="w-6 h-6 text-[#00662E]" />
                    </div>

                    <div className="space-y-1.5">
                        <h2 className="text-[18px] font-bold text-[#111827]">
                            Password updated
                        </h2>
                        <p className="text-[14px] text-[#4b5563] leading-relaxed">
                            Your password for{' '}
                            <span className="font-semibold text-[#111827]">
                                sora@metricflow.io
                            </span>{' '}
                            has been updated successfully.
                        </p>
                    </div>

                    <button
                        type="button"
                        onClick={onBackToSignIn}
                        className="w-full h-[46px] rounded-md bg-[#00662E] hover:bg-[#005225] active:scale-[0.99] text-white text-[14.5px] font-semibold flex items-center justify-center gap-2 transition-all cursor-pointer"
                    >
                        <ArrowLeft className="w-4 h-4 stroke-[2.2]" />
                        <span>Back to sign in</span>
                    </button>
                </div>
            )}
        </div>
    );
};

// ==========================================
// 4. MAIN APP COMPONENT
// ==========================================

export default function ResetPassword() {
    const [toast, setToast] = useState(null);
    const { resetToken } = useParams();

    console.log(resetToken);


    const handleBackToSignIn = (e) => {
        if (e) e.preventDefault();
        setToast({ message: 'Navigating back to sign in screen...' });
    };

    useEffect(() => {
        if (!toast) return;
        const timer = setTimeout(() => setToast(null), 3200);
        return () => clearTimeout(timer);
    }, [toast]);

    return (
        <div className="min-h-screen w-full bg-[#F6F9F4] flex flex-col items-center justify-center px-4 py-12 font-sans antialiased">
            {/* 1. Brand Header */}
            <BrandHeader email="sora@metricflow.io" />

            {/* 2. Main Card */}
            <SetNewPasswordCard onBackToSignIn={handleBackToSignIn} />

            {/* 3. Footer Link */}
            <p className="mt-7 text-[14px] text-[#526056] text-center">
                Remember your password?{' '}
                <a
                    href="#sign-in"
                    onClick={handleBackToSignIn}
                    className="font-semibold text-[#00662E] hover:text-[#005225] hover:underline transition-colors"
                >
                    Back to sign in
                </a>
            </p>

            {/* Subtle Toast Notification */}
            <ToastNotification toast={toast} onClose={() => setToast(null)} />
        </div>
    );
}