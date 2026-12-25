import { useState } from "react";
import { EyeOff, Eye } from "lucide-react";
import { Link } from "react-router";

interface InputProps {
    name?: string;
    label: string;
    type: string;
    value: string;
    placeholder: string;
    classname?: string;
    handleChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
    forgotPassword?: boolean;
}

function Input({
    name,
    label,
    type,
    value,
    placeholder,
    classname,
    handleChange,
    forgotPassword
}: InputProps) {

    const [showPassword, setShowPassword] = useState<boolean>(false)

    return (
        <div>
            <div className="flex items-center justify-between mb-1.5">
                <label
                    htmlFor="work-email"
                    className="block text-[13.5px] font-medium text-[#1f2937] mb-1.5">
                    {label}
                </label>
                {forgotPassword && 
                <Link
                    to={'/forgot-password'}
                    className="text-[13px] font-medium text-[#047857] hover:text-[#046c31] hover:underline transition-colors focus:outline-none"
                >
                    Forgot password?
                </Link>}
            </div>
            <div className="relative">
                <input
                    name={name}
                    type={type === "password" ? showPassword ? 'text' : 'password' : type}
                    autoComplete="email"
                    value={value}
                    onChange={handleChange}
                    placeholder={placeholder}
                    className={`${classname} w-full rounded-md bg-[#f1f4ee] border border-[#d4dbd0] px-3.5 py-2.5 text-[14.5px] text-[#111827] placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-[#046c31]/20 focus:border-[#046c31] transition-all`}
                />
                {type === "password" && <button
                    type="button"
                    onClick={() => setShowPassword((prev) => !prev)}
                    aria-label={showPassword ? 'Hide password' : 'Show password'}
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-[#4b5563] hover:text-[#111827] transition-colors focus:outline-none p-0.5"
                >
                    {showPassword ? (
                        <EyeOff className="w-[18px] h-[18px]" />
                    ) : (
                        <Eye className="w-[18px] h-[18px]" />
                    )}
                </button>}
            </div>
        </div>
    )
}

export default Input