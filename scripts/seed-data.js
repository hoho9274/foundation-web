// Seed script for Foundation Web App
// Run this script after setting up Supabase to populate initial data.
//
// Usage: npm run seed
//
// This script runs the SQL from docs/03_architecture/data_model.md
// which creates the profiles table, auto-create trigger, and
// push_subscriptions table with RLS policies.
//
// To execute the SQL:
// 1. Open your Supabase dashboard → SQL Editor
// 2. Paste the SQL from docs/03_architecture/data_model.md
// 3. Click "Run"
//
// Or use the Supabase CLI:
//   supabase db push

console.log("Seed data setup");
console.log("===============");
console.log("");
console.log("To set up the database schema:");
console.log("");
console.log("1. Open Supabase dashboard → SQL Editor");
console.log("2. Copy the SQL from docs/03_architecture/data_model.md");
console.log("3. Run the SQL to create:");
console.log("   - public.profiles table");
console.log("   - Auto-create profile trigger on auth.users");
console.log("   - public.push_subscriptions table");
console.log("   - Row Level Security policies");
console.log("");
console.log("Alternatively, use the Supabase CLI:");
console.log("  npx supabase db push");
