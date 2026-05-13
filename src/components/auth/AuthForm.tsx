"use client";

import { Button } from "@/components/ui/Button";
import { Input } from "@/components/ui/Input";
import { useRouter } from "next/navigation";
import { useCallback, useState, useTransition } from "react";

interface AuthFormProps {
  mode: "login" | "register";
  action: (formData: FormData) => Promise<{ error?: string; success?: string }>;
}

export function AuthForm({ mode, action }: AuthFormProps) {
  const router = useRouter();
  const [isPending, startTransition] = useTransition();
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState<string | null>(null);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleSubmit = useCallback(
    (e: React.FormEvent) => {
      e.preventDefault();
      setError(null);
      setSuccess(null);

      const formData = new FormData();
      formData.set("email", email);
      formData.set("password", password);

      startTransition(async () => {
        const result = await action(formData);
        if (result?.error) {
          setError(result.error);
        } else if (result?.success) {
          setSuccess(result.success);
        }
      });
    },
    [email, password, action]
  );

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <Input
        id="email"
        label="Email"
        type="email"
        placeholder="you@example.com"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
        required
        autoComplete={mode === "register" ? "email" : "username"}
      />
      <Input
        id="password"
        label="Password"
        type="password"
        placeholder="••••••••"
        value={password}
        onChange={(e) => setPassword(e.target.value)}
        required
        minLength={6}
        autoComplete={mode === "register" ? "new-password" : "current-password"}
      />
      {error && (
        <div className="rounded-lg bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800 p-3 text-sm text-red-700 dark:text-red-400">
          {error}
        </div>
      )}
      {success && (
        <div className="rounded-lg bg-green-50 dark:bg-green-900/20 border border-green-200 dark:border-green-800 p-3 text-sm text-green-700 dark:text-green-400">
          {success}
        </div>
      )}
      <Button type="submit" className="w-full" loading={isPending}>
        {mode === "login" ? "Sign In" : "Create Account"}
      </Button>
      <p className="text-center text-sm text-slate-600 dark:text-slate-400">
        {mode === "login" ? (
          <>
            Don&apos;t have an account?{" "}
            <button
              type="button"
              onClick={() => router.push("/register")}
              className="font-medium text-primary-600 hover:text-primary-500"
            >
              Sign up
            </button>
          </>
        ) : (
          <>
            Already have an account?{" "}
            <button
              type="button"
              onClick={() => router.push("/login")}
              className="font-medium text-primary-600 hover:text-primary-500"
            >
              Sign in
            </button>
          </>
        )}
      </p>
    </form>
  );
}
