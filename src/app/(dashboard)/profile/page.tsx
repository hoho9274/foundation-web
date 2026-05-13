import { Card } from "@/components/ui/Card";
import { PushNotificationManager } from "@/components/notifications/PushNotificationManager";

export default function ProfilePage() {
  return (
    <div className="space-y-8 max-w-2xl">
      <div>
        <h1 className="text-2xl font-bold text-slate-900 dark:text-slate-100">
          Profile
        </h1>
        <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">
          Manage your account and notification settings.
        </p>
      </div>

      <Card>
        <h3 className="font-semibold text-slate-900 dark:text-slate-100">
          Account Information
        </h3>
        <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">
          Your account is managed by Supabase Auth. Visit the Supabase dashboard
          to manage advanced settings like MFA and linked identities.
        </p>
        <div className="mt-4 p-4 rounded-lg bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700">
          <p className="text-sm text-slate-600 dark:text-slate-400">
            To customize this page, add profile fields to the{" "}
            <code className="text-xs bg-slate-200 dark:bg-slate-700 px-1 rounded">
              public.profiles
            </code>{" "}
            table and edit{" "}
            <code className="text-xs bg-slate-200 dark:bg-slate-700 px-1 rounded">
              src/app/(dashboard)/profile/page.tsx
            </code>
            .
          </p>
        </div>
      </Card>

      <PushNotificationManager />
    </div>
  );
}
