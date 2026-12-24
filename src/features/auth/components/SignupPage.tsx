import React, { useState } from 'react';
import { ArrowRight, CheckCircle2, Loader2, TriangleExclamationPoint } from 'lucide-react';
import Logo from '../../../assets/logo.png';
import Input from '../../../components/ui/Input';
import { GitHubIcon, GoogleIcon } from '../../../assets/index';
import { Link, useNavigate } from 'react-router';
import { useMutation } from '@tanstack/react-query';
import { useAuth } from '../../../context/AuthContext';
import { signupSchema } from '../../../utils/formSchemas';
import z from 'zod';
import BrandHeader from '../../../layouts/BrandHeader';


const SignupPage = () => {

  const [input, setInput] = useState({
    username: '',
    email: '',
    password: ''
  });
  const [errors, setErrors] = useState<Record<string, string[]>>({});
  const [signedUpBanner, setSignedUpBanner] = useState<boolean>(false);
  const { signup } = useAuth();
  const navigate = useNavigate();

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setInput(prev => ({
      ...prev,
      [name]: value
    }))
  }

  const { mutate, isPending, isError, error: apiError } = useMutation({
    mutationFn: signup,
    onSuccess: async () => {
      setSignedUpBanner(true)
      setTimeout(() => {
        navigate('/login')
      }, 3000);
    }
  })

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const result = signupSchema.safeParse(input)
    if (!result.success) {
      setErrors(z.flattenError(result.error).fieldErrors);
      return;
    }
    setErrors({});
    mutate(input)
  }

  const handleSignupWithGoogle = () => {
    window.location.href = "http://localhost:8080/api/v1/users/google";
  }

  const handleSignupWithGithub = () => {
    window.location.href = "http://localhost:8080/api/v1/users/github";
  }

  return (
    <div className="min-h-screen w-full bg-[#f7faf5] flex flex-col items-center justify-center px-4 py-10 sm:py-12 font-sans antialiased text-[#111827]">
      <div className="w-full max-w-[420px] flex flex-col items-center">
        {/* Header / Brand Section */}
        <BrandHeader 
          heading='Create your account'
          subtitle='Join B2B SaaS and indie operators sharing real playbooks.'
        />

        {/* Login Card */}
        <main className="w-full bg-white border border-[#dfe4dc] rounded-sm p-7 sm:p-8 shadow-[0_1px_2px_rgba(0,0,0,0.02)]">
          {
            isError && (
              <div className="mb-5 flex items-center gap-2.5 rounded-md bg-red-50 border border-red-300 px-3.5 py-2.5 text-[13px] font-medium text-red-600">
                <TriangleExclamationPoint className="w-4 h-4 shrink-0" />
                <span>{apiError?.message}</span>
              </div>
            )
          }
          {signedUpBanner && (
            <div className="mb-5 flex items-center gap-2.5 rounded-md bg-[#eef7f1] border border-[#cce5d4] px-3.5 py-2.5 text-[13px] font-medium text-[#046c31]">
              <CheckCircle2 className="w-4 h-4 shrink-0" />
              <span>Account created! Redirecting to login</span>
            </div>
          )}

          <form className="space-y-5" noValidate onSubmit={handleSubmit}>
            <div>
              <Input
                name='username'
                label='Username'
                type='text'
                value={input.username}
                placeholder='doejohn'
                handleChange={handleInputChange}
              />
              {errors.username && <span className='text-red-500 text-xs'>{errors.username[0]}</span>}
            </div>
            {/* Work email */}
            <div>
              <Input
                name="email"
                label='Work email'
                type='email'
                value={input.email}
                placeholder='name@company.com'
                handleChange={handleInputChange}
              />
              {errors.email && <span className='text-red-500 text-xs'>{errors.email[0]}</span>}
            </div>

            {/* Password */}
            <div>
              <Input
                name="password"
                label='Password'
                type='password'
                value={input.password}
                placeholder='********'
                handleChange={handleInputChange}
              />
              {errors.password && <span className='text-red-500 text-xs'>{errors.password[0]}</span>}
            </div>

            {/* Primary Sign in Button */}
            <button
              type="submit"
              disabled={isPending}
              className="w-full py-2.5 px-4 rounded-md bg-[#046c31] hover:bg-[#035627] active:scale-[0.99] text-white text-[14.5px] font-semibold flex items-center justify-center gap-2 transition-all shadow-sm disabled:opacity-80 disabled:cursor-not-allowed mt-1"
            >
              {isPending ? (
                <>
                  <Loader2 className="w-4 h-4 animate-spin" />
                  <span>Creating your account</span>
                </>
              ) : (
                <>
                  <span>Create account</span>
                  <ArrowRight className="w-4 h-4 stroke-[2.2]" />
                </>
              )}
            </button>
          </form>

          {/* Divider */}
          <div className="relative my-6 flex items-center">
            <div className="flex-grow border-t border-[#e5e9e2]" />
            <span className="flex-shrink mx-3 text-[12.5px] font-medium text-[#4b5563]">
              or continue with
            </span>
            <div className="flex-grow border-t border-[#e5e9e2]" />
          </div>

          {/* Social Login Buttons */}
          <div className="grid grid-cols-2 gap-3">
            <button
              type="button"
              onClick={handleSignupWithGoogle}
              className="w-full py-2.5 px-3 rounded-md bg-white border border-[#d1d5db] hover:bg-[#f9fafb] active:scale-[0.99] text-[13.5px] font-medium text-[#1f2937] flex items-center justify-center gap-2 transition-all"
            >
              <GoogleIcon />
              <span>Google</span>
            </button>
            <button
              type="button"
              onClick={handleSignupWithGithub}
              className="w-full py-2.5 px-3 rounded-md bg-white border border-[#d1d5db] hover:bg-[#f9fafb] active:scale-[0.99] text-[13.5px] font-medium text-[#1f2937] flex items-center justify-center gap-2 transition-all"
            >
              <GitHubIcon />
              <span>GitHub</span>
            </button>
          </div>
        </main>

        {/* Footer below card */}
        <footer className="mt-6 text-center text-[13.5px] text-[#4b5563]">
          Already have an account?{' '}
          <Link
            to={'/login'}
            // onClick={() => showNotification('Opening Canopy account creation…', 'info')}
            className="font-semibold text-[#046c31] hover:text-[#035627] hover:underline transition-colors focus:outline-none"
          >
            Sign in
          </Link>
        </footer>
      </div>
    </div>
  )
}

export default SignupPage