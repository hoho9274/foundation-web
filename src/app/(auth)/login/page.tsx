import { AuthForm } from "@/components/auth/AuthForm";
import { OAuthButtons } from "@/components/auth/OAuthButtons";
import { PhoneAuth } from "@/components/auth/PhoneAuth";
import { signInWithEmail } from "@/features/auth/actions";
import Link from "next/link";

export default function LoginPage() {
  return (
    <div className="min-h-screen flex items-center justify-center px-4 py-12">
      <div className="w-full max-w-sm space-y-6">
        <div className="text-center">
          <h1 className="text-2xl font-bold text-slate-900 dark:text-slate-100">
            Welcome back
          </h1>
          <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">
            Sign in to your account
          </p>
        </div>

        <AuthForm mode="login" action={signInWithEmail} />

        <div className="text-center">
          <Link
            href="/forgot-password"
            className="text-sm text-primary-600 hover:text-primary-500"
          >
            Forgot your password?
          </Link>
        </div>

        <OAuthButtons />

        <PhoneAuth />
      </div>
    </div>
  );
}
