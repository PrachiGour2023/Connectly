import { useState } from 'react';
import { ArrowRight, Loader2, CheckCircle2, TriangleExclamationPoint } from 'lucide-react';
import Input from '../../../components/ui/Input';
import { GitHubIcon, GoogleIcon } from '../../../assets/index';
import { Link, useNavigate } from 'react-router';
import { useMutation } from '@tanstack/react-query';
import { useAuth } from '../../../context/AuthContext';
import { loginSchema } from '../../../utils/formSchemas';
import z from 'zod';
import BrandHeader from '../../../layouts/BrandHeader';

const LoginPage = () => {

  const navigate = useNavigate();
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [errors, setErrors] = useState<Record<string, string[]>>({});
  const [signedInBanner, setSignedInBanner] = useState<boolean>(false);
  const { login, setUser } = useAuth();


  const { mutate: userLogin, isPending, isError, error: apiError } = useMutation({
    mutationFn: (credentials: { username: string; password: string }) => login(credentials),
    onSuccess: (user) => {
      setSignedInBanner(true)
      setTimeout(() => {
        setUser(user)
        navigate('/dashboard')
      }, 3000);
    }
  })

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    const result = loginSchema.safeParse({ username, password })
    if (!result.success) {
      setErrors(z.flattenError(result.error).fieldErrors)
      return;
    }

    setErrors({});
    userLogin({ username, password })
  }

  const handleLoginWithGoogle = () => {
    window.location.href = "http://localhost:8080/api/v1/users/google";
  }

  return (
    <div className="min-h-screen w-full bg-[#f7faf5] flex flex-col items-center justify-center px-4 py-10 sm:py-12 font-sans antialiased text-[#111827]">
      <div className="w-full max-w-[420px] flex flex-col items-center">
        {/* Header / Brand Section */}
        <BrandHeader
          heading='Welcome back'
          subtitle='Sign in to read operator notes, posts, and peer discussions.'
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
          {signedInBanner && (
            <div className="mb-5 flex items-center gap-2.5 rounded-md bg-[#eef7f1] border border-[#cce5d4] px-3.5 py-2.5 text-[13px] font-medium text-[#046c31]">
              <CheckCircle2 className="w-4 h-4 shrink-0" />
              <span>Signed in successfully. Redirecting to your feed…</span>
            </div>
          )}

          <form className="space-y-5" noValidate onSubmit={handleSubmit}>
            {/* Work email */}
            <div>

              <Input
                label='Username'
                type='username'
                value={username}
                placeholder='doejohn'
                handleChange={(e) => setUsername(e.target.value)}
              />
              {errors.username && <span className='text-red-500 text-xs'>{errors.username[0]}</span>}
            </div>

            {/* Password */}
            <div>
              <Input
                label='Password'
                type='password'
                value={password}
                placeholder='********'
                handleChange={(e) => setPassword(e.target.value)}
                forgotPassword={true}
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
                  <span>Signing in…</span>
                </>
              ) : (
                <>
                  <span>Sign in</span>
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
              onClick={handleLoginWithGoogle}
              className="w-full py-2.5 px-3 rounded-md bg-white border border-[#d1d5db] hover:bg-[#f9fafb] active:scale-[0.99] text-[13.5px] font-medium text-[#1f2937] flex items-center justify-center gap-2 transition-all"
            >
              <GoogleIcon />
              <span>Google</span>
            </button>
            <button
              type="button"
              // onClick={() => showNotification('Continuing with GitHub SSO…', 'info')}
              className="w-full py-2.5 px-3 rounded-md bg-white border border-[#d1d5db] hover:bg-[#f9fafb] active:scale-[0.99] text-[13.5px] font-medium text-[#1f2937] flex items-center justify-center gap-2 transition-all"
            >
              <GitHubIcon />
              <span>GitHub</span>
            </button>
          </div>
        </main>

        {/* Footer below card */}
        <footer className="mt-6 text-center text-[13.5px] text-[#4b5563]">
          New to Connectly?{' '}
          <Link
            to={'/create-account'}
            className="font-semibold text-[#046c31] hover:text-[#035627] hover:underline transition-colors focus:outline-none"
          >
            Create an account
          </Link>
        </footer>
      </div>

      {/* Unobtrusive Toast Notification */}
      {/* <Toast toast={toast} onClose={() => setToast(null)} /> */}
    </div>
  )
}

export default LoginPage