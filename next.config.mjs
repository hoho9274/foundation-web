/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  env: {
    // Build-time fallbacks — override with real values in .env.local or Vercel
    NEXT_PUBLIC_SUPABASE_URL:
      process.env.NEXT_PUBLIC_SUPABASE_URL || "https://placeholder.supabase.co",
    NEXT_PUBLIC_SUPABASE_ANON_KEY:
      process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY || "placeholder-anon-key",
    SUPABASE_SERVICE_ROLE_KEY:
      process.env.SUPABASE_SERVICE_ROLE_KEY || "placeholder-service-key",
    NEXT_PUBLIC_VAPID_PUBLIC_KEY:
      process.env.NEXT_PUBLIC_VAPID_PUBLIC_KEY || "placeholder-vapid-key",
    VAPID_PRIVATE_KEY:
      process.env.VAPID_PRIVATE_KEY || "placeholder-vapid-private-key",
    VAPID_SUBJECT:
      process.env.VAPID_SUBJECT || "mailto:admin@example.com",
  },
};

export default nextConfig;
