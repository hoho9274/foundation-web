import { Card } from "@/components/ui/Card";
import Link from "next/link";

export default function DashboardPage() {
  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-2xl font-bold text-slate-900 dark:text-slate-100">
          Dashboard
        </h1>
        <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">
          Welcome to your foundation. Start building your features here.
        </p>
      </div>

      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        <Card>
          <h3 className="font-semibold text-slate-900 dark:text-slate-100">
            Profile
          </h3>
          <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">
            Manage your account settings and preferences.
          </p>
          <Link
            href="/profile"
            className="mt-4 inline-flex text-sm font-medium text-primary-600 hover:text-primary-500"
          >
            View Profile →
          </Link>
        </Card>

        <Card>
          <h3 className="font-semibold text-slate-900 dark:text-slate-100">
            Notifications
          </h3>
          <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">
            Manage push notification subscriptions and preferences.
          </p>
          <Link
            href="/profile"
            className="mt-4 inline-flex text-sm font-medium text-primary-600 hover:text-primary-500"
          >
            Manage →
          </Link>
        </Card>

        <Card>
          <h3 className="font-semibold text-slate-900 dark:text-slate-100">
            Your First Feature
          </h3>
          <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">
            This is where you add your first business feature. Edit{" "}
            <code className="text-xs bg-slate-100 dark:bg-slate-700 px-1 rounded">
              src/app/(dashboard)/page.tsx
            </code>
          </p>
          <Link
            href="#"
            className="mt-4 inline-flex text-sm font-medium text-primary-600 hover:text-primary-500"
          >
            Get Started →
          </Link>
        </Card>
      </div>
    </div>
  );
}
