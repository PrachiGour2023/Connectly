import React, { useState, useEffect } from 'react';
import {
    Mail,
    Loader2,
    CheckCircle2,
    ArrowLeft,
    TriangleExclamationPoint
} from 'lucide-react';
import { useMutation } from '@tanstack/react-query';
import { authServices } from '../authService';
import { Link } from 'react-router';
import BrandHeader from '../../../layouts/BrandHeader';
import Input from '../../../components/ui/Input';
import { emailVarifySchema } from '../../../utils/formSchemas';
import z from 'zod';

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
                className="ml-2 text-white/60 hover:text-white text-xs font-semibold focus:outline-none"
            >
                Dismiss
            </button>
        </div>
    );
};

const ResetPasswordCard = () => {
    const [email, setEmail] = useState('');
    const [error, setError] = useState({});
    const [isSent, setIsSent] = useState(false);
    const [signedInBanner, setSignedInBanner] = useState(false)

    const handleSubmit = (e) => {
        e.preventDefault();
        const result = emailVarifySchema.safeParse({ email })
        if (!result.success) {
            setError(z.flattenError(result.error).fieldErrors)
            return;
        }
        setError({})
        forgotUserPassword(email)
    };

    const handleChangeEmail = () => {
        setIsSent(false);
        setError('');
    };

    const { mutate: forgotUserPassword, isPending, isError, error: apiError } = useMutation({
        mutationFn: authServices.forgotPassword,
        onSuccess: (res) => {
            if (res.success) {
                setSignedInBanner(true)
                setTimeout(() => {
                    setIsSent(true);
                }, 850)
            }
        }
    })

    return (
        <div className="w-full max-w-[420px] bg-white border border-[#E2E7DF] rounded-[6px] p-7 sm:p-8 shadow-[0_1px_2px_rgba(0,0,0,0.02)]">
            {
                isError && (
                    <div className="mb-5 flex items-center gap-2.5 rounded-md bg-red-50 border border-red-300 px-3.5 py-2.5 text-[13px] font-medium text-red-600">
                        <TriangleExclamationPoint className="w-4 h-4 shrink-0" />
                        <span>{apiError?.message}</span>
                    </div>
                )
            }
            {signedInBanner && (
                <div className="mb-5 flex items-center gap-2.5 rounded-md bg-[#eef7f1] border border-[#cce5d4] px-3.5 py-2.5 text-[13px] font-medium text-[#046c31]">
                    <CheckCircle2 className="w-4 h-4 shrink-0" />
                    <span>Signed in successfully. Redirecting to your feed…</span>
                </div>
            )}
            {!isSent ? (
                <form onSubmit={handleSubmit} className="space-y-5" noValidate>
                    <div>
                        <Input
                            label='Work email'
                            type='email'
                            value={email}
                            placeholder="you@company.com"
                            handleChange={(e) => {
                                setEmail(e.target.value);
                                if (error) setError('');
                            }}
                        />
                        {error.email && <span className='text-red-500 text-xs'>{error.email[0]}</span>}
                    </div>
                    <div className='flex flex-col items-center space-y-2'>
                        <button
                            type="submit"
                            disabled={isPending}
                            onClick={() => forgotUserPassword(email)}
                            className="w-full h-[46px] rounded-[5px] bg-[#0B6633] hover:bg-[#095329] active:scale-[0.99] text-white text-[14.5px] font-semibold flex items-center justify-center gap-2 transition-all disabled:opacity-75 cursor-pointer"
                        >
                            {isPending ? (
                                <>
                                    <Loader2 className="w-4 h-4 animate-spin" />
                                    <span>Sending link...</span>
                                </>
                            ) : (
                                <>
                                    <span>Send reset link</span>
                                    <Mail className="w-[17px] h-[17px] stroke-[2.1]" />
                                </>
                            )}
                        </button>
                        <Link
                            to={'/login'}
                            className="pt-1 inline-flex items-center gap-1.5 text-[13.5px] font-medium text-[#0B6633] hover:text-[#095329] hover:underline focus:outline-none cursor-pointer"
                        >
                            <ArrowLeft className="w-3.5 h-3.5" />
                            <span>Return to sign in</span>
                        </Link>
                    </div>
                </form>
            ) : (
                <div className="text-center space-y-5 py-1">
                    <div className="mx-auto w-11 h-11 rounded-full bg-[#eaf4ed] border border-[#cde3d4] flex items-center justify-center">
                        <CheckCircle2 className="w-6 h-6 text-[#0B6633]" />
                    </div>

                    <div className="space-y-1.5">
                        <h2 className="text-[17px] font-bold text-[#111827]">
                            Check your inbox
                        </h2>
                        <p className="text-[14px] text-[#4b5563] leading-relaxed">
                            Check your inbox — we sent a reset link to{' '}
                            <span className="font-semibold text-[#111827] break-all">
                                {email.trim()}
                            </span>
                        </p>
                    </div>

                    <div className="space-y-2.5 pt-1">
                        <button
                            type="button"
                            onClick={handleChangeEmail}
                            className="w-full h-[42px] rounded-[5px] bg-[#F1F4EF] hover:bg-[#e7ece4] border border-[#D6DCD3] text-[#1f2937] text-[13.5px] font-medium flex items-center justify-center gap-1.5 transition-colors cursor-pointer"
                        >
                            <span>Use a different email</span>
                        </button>

                        <Link
                            to={'/login'}
                            className="pt-1 inline-flex items-center gap-1.5 text-[13.5px] font-medium text-[#0B6633] hover:text-[#095329] hover:underline focus:outline-none cursor-pointer"
                        >
                            <ArrowLeft className="w-3.5 h-3.5" />
                            <span>Return to sign in</span>
                        </Link>
                    </div>
                </div>
            )}
        </div>
    );
};

function ForgotPassword() {
    return (
        <div className="min-h-screen w-full bg-[#F6F9F4] flex flex-col items-center justify-center px-4 py-12 font-sans antialiased">
            <BrandHeader
                heading='Reset your password'
                subtitle='Enter your work email and we&apos;ll send you a reset link.'
            />
            <ResetPasswordCard />
        </div>
    );
}

export default ForgotPassword;