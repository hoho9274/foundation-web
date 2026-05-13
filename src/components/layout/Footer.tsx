export function Footer() {
  return (
    <footer className="border-t border-slate-200 dark:border-slate-700 py-8 mt-auto">
      <div className="max-w-6xl mx-auto px-4 text-center text-sm text-slate-500 dark:text-slate-500">
        <p>
          Built with{" "}
          <a
            href="https://nextjs.org"
            className="underline hover:text-slate-700 dark:hover:text-slate-300"
            target="_blank"
            rel="noopener noreferrer"
          >
            Next.js
          </a>
          ,{" "}
          <a
            href="https://supabase.com"
            className="underline hover:text-slate-700 dark:hover:text-slate-300"
            target="_blank"
            rel="noopener noreferrer"
          >
            Supabase
          </a>
          , and{" "}
          <a
            href="https://tailwindcss.com"
            className="underline hover:text-slate-700 dark:hover:text-slate-300"
            target="_blank"
            rel="noopener noreferrer"
          >
            Tailwind CSS
          </a>
          .
        </p>
      </div>
    </footer>
  );
}
