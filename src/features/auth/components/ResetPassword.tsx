import { useState } from 'react';
import {
    CheckCircle2,
    RotateCcw,
    Loader2,
    ArrowLeft,
    TriangleExclamationPoint
} from 'lucide-react';
import { Link, useParams, useSearchParams } from 'react-router';
import BrandHeader from '../../../layouts/BrandHeader';
import Input from '../../../components/ui/Input';
import { resetPasswordSchema } from '../../../utils/formSchemas';
import { useMutation } from '@tanstack/react-query';
import { authServices } from '../authService';

const PASSWORD_RULES = [
    'at least 8 characters',
    "Includes at least one uppercase letter",
    "Includes at least one lowercase letter",
    "Includes at least one number",
    "Includes at least one special character"
];

interface ParamProps {
    resetToken: string | undefined,
    email: string | null
}

const SetNewPasswordCard = ({ resetToken, email }: ParamProps) => {
    const [newPassword, setNewPassword] = useState('');
    const [confirmPassword, setConfirmPassword] = useState('');
    const [submitted, setSubmitted] = useState(false);
    const [isSuccess, setIsSuccess] = useState(false);

    const passwordCheck = resetPasswordSchema.safeParse({ password: newPassword })
    const failedMessage = passwordCheck.success ? [] : passwordCheck.error.issues.map(issue => issue.message)
    const isPasswordValid = passwordCheck.success;
    const passwordsMatch = confirmPassword.length > 0 && newPassword === confirmPassword;
    const showMismatchError =
        (confirmPassword.length > 0 || submitted) &&
        newPassword !== confirmPassword;

    const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        setSubmitted(true);
        if (!resetToken || !isPasswordValid || !passwordsMatch) {
            return;
        }
        resetUserPassword({ resetToken, password: newPassword })
    };

    const { mutate: resetUserPassword, isPending, isError, error: apiError } = useMutation({
        mutationFn: ({ resetToken, password }: { resetToken: string; password: string }) =>
            authServices.resetPassword(resetToken, password),
        onSuccess: (res: any) => {
            if (res.data.success) {
                setTimeout(() => {
                    setIsSuccess(true);
                }, 900);
            }
        }
    })

    return (
        <div className="w-full max-w-md bg-[#FFFFFF] border border-[#E2E8DF] rounded-lg p-6 sm:p-8 shadow-[0_1px_2px_rgba(0,0,0,0.02)]">
            {
                isError && (
                    <div className="mb-5 flex items-center gap-2.5 rounded-md bg-red-50 border border-red-300 px-3.5 py-2.5 text-[13px] font-medium text-red-600">
                        <TriangleExclamationPoint className="w-4 h-4 shrink-0" />
                        <span>{apiError?.message}</span>
                    </div>
                )
            }
            {!isSuccess ? (
                <form onSubmit={handleSubmit} className="space-y-5" noValidate>
                    {/* New password field */}
                    <div className="space-y-2">
                        <Input
                            label='New password'
                            type='password'
                            value={newPassword}
                            handleChange={(e) => setNewPassword(e.target.value)}
                            placeholder="Enter new password"
                        />
                        <ul className="space-y-1.5 pt-1" aria-live="polite">
                            {
                                PASSWORD_RULES.map((rule) => {
                                    const passed = !failedMessage.includes(rule)
                                    return (
                                        <li className="flex items-center gap-2 text-[13px] transition-colors" key={rule}>
                                            <CheckCircle2
                                                className={`w-4 h-4 shrink-0 transition-colors ${passed ? 'text-[#00662E]' : 'text-[#7c8a80]'
                                                    }`}
                                            />
                                            <span
                                                className={
                                                    passed
                                                        ? 'text-[#00662E] font-medium'
                                                        : 'text-[#526056]'
                                                }
                                            >
                                                {rule}
                                            </span>
                                        </li>

                                    )
                                })
                            }
                        </ul>
                    </div>

                    {/* Confirm new password field */}
                    <div className="space-y-2">
                        <Input
                            label='Confirm new password'
                            type='password'
                            value={confirmPassword}
                            handleChange={(e) => setConfirmPassword(e.target.value)}
                            placeholder="Re-enter new password"
                        />
                        {showMismatchError && (
                            <p className="text-[12.5px] text-rose-600 pt-0.5">
                                Passwords do not match.
                            </p>
                        )}
                    </div>

                    {/* Primary CTA button */}
                    <button
                        type="submit"
                        disabled={isPending}
                        className="w-full h-[46px] mt-1 rounded-md bg-[#00662E] hover:bg-[#005225] active:scale-[0.99] text-white text-[14.5px] font-semibold flex items-center justify-center gap-2 transition-all disabled:opacity-75 cursor-pointer"
                    >
                        {isPending ? (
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
                                {email}
                            </span>{' '}
                            has been updated successfully.
                        </p>
                    </div>

                    <button
                        type="button"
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

export default function ResetPassword() {
    const { resetToken } = useParams();
    const [searchParams] = useSearchParams();
    console.log(searchParams);

    const email = searchParams.get('email');

    console.log(resetToken, email);

    return (
        <div className="min-h-screen w-full bg-[#F6F9F4] flex flex-col items-center justify-center px-4 py-12 font-sans antialiased">
            <BrandHeader
                heading='Set a new password'
                subtitle='Choose a strong password for'
                email={email} />

            {/* Main Card */}
            <SetNewPasswordCard resetToken={resetToken} email={email} />

            {/* Footer Link */}
            <p className="mt-7 text-[14px] text-[#526056] text-center">
                Remember your password?{' '}
                <Link
                    to={'/login'}
                    className="font-semibold text-[#00662E] hover:text-[#005225] hover:underline transition-colors"
                >
                    Back to sign in
                </Link>
            </p>
        </div>
    );
}