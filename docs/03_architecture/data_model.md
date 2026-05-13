# Data Model

## 1. Entity List

| Entity | Description | Owner | Notes |
|---|---|---|---|
| User | Core user identity managed by Supabase Auth | Supabase Auth | Schema: `auth.users` — managed by Supabase |
| Profile | Public user metadata (display name, avatar) | User | Schema: `public.profiles` — created on first login |
| PushSubscription | Web push notification subscription tokens | User | Schema: `public.push_subscriptions` — one per user per device |

## 2. Entity Details

## Entity: User (auth.users — managed by Supabase Auth)

This entity is fully managed by Supabase Auth. The foundation does not modify its schema.

| Field | Type | Required | Description |
|---|---|---:|---|
| id | uuid | Yes | Unique identifier (primary key) |
| email | text | No | User email (nullable for phone-only users) |
| phone | text | No | User phone number (nullable for email-only users) |
| encrypted_password | text | No | Hashed password (null for OAuth users) |
| email_confirmed_at | timestamptz | No | When email was verified |
| phone_confirmed_at | timestamptz | No | When phone was verified |
| raw_app_meta_data | jsonb | Yes | Provider info, OAuth provider names |
| raw_user_meta_data | jsonb | Yes | User-provided metadata on signup |
| created_at | timestamptz | Yes | Account creation timestamp |
| updated_at | timestamptz | Yes | Last update timestamp |

## Entity: Profile (public.profiles)

Stores public-facing user information. Created automatically on first login via database trigger.

| Field | Type | Required | Description |
|---|---|---:|---|
| id | uuid | Yes | Primary key, references auth.users(id) |
| display_name | text | No | User's chosen display name |
| avatar_url | text | No | URL to user's avatar image |
| created_at | timestamptz | Yes | Profile creation timestamp |
| updated_at | timestamptz | Yes | Last update timestamp |

## Entity: PushSubscription (public.push_subscriptions)

Stores Web Push API subscription objects for delivering push notifications.

| Field | Type | Required | Description |
|---|---|---:|---|
| id | uuid | Yes | Primary key |
| user_id | uuid | Yes | References auth.users(id) |
| endpoint | text | Yes | Push service endpoint URL |
| p256dh | text | Yes | User's public encryption key (Base64) |
| auth | text | Yes | User's authentication secret (Base64) |
| user_agent | text | No | Browser user agent string for debugging |
| created_at | timestamptz | Yes | Subscription creation timestamp |
| updated_at | timestamptz | Yes | Last refresh timestamp |

## 3. Relationships

| From | Relationship | To | Notes |
|---|---|---|---|
| Profile | belongs_to (1:1) | User (auth.users) | profile.id = user.id |
| PushSubscription | belongs_to (1:N) | User (auth.users) | push_subscriptions.user_id = user.id |

## 4. Retention / Deletion

| Entity | Retention | Delete Rule | Audit Required? |
|---|---|---|---|
| User (auth.users) | Until account deletion | Cascades to profiles and push_subscriptions | Login/logout events |
| Profile (public.profiles) | Until user deletion | CASCADE on user delete | No |
| PushSubscription (public.push_subscriptions) | Until unsubscribed or user deleted | CASCADE on user delete | No |

## 5. Database Schema (SQL)

The following SQL should be run in the Supabase SQL Editor to set up the initial schema:

```sql
-- Profiles table
CREATE TABLE public.profiles (
  id UUID PRIMARY KEY REFERENCES auth.users(id) ON DELETE CASCADE,
  display_name TEXT,
  avatar_url TEXT,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

-- Auto-create profile on signup
CREATE OR REPLACE FUNCTION public.handle_new_user()
RETURNS TRIGGER AS $$
BEGIN
  INSERT INTO public.profiles (id, display_name)
  VALUES (
    NEW.id,
    COALESCE(NEW.raw_user_meta_data->>'display_name', split_part(NEW.email, '@', 1))
  );
  RETURN NEW;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

CREATE TRIGGER on_auth_user_created
  AFTER INSERT ON auth.users
  FOR EACH ROW EXECUTE FUNCTION public.handle_new_user();

-- Push subscriptions table
CREATE TABLE public.push_subscriptions (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
  endpoint TEXT NOT NULL,
  p256dh TEXT NOT NULL,
  auth TEXT NOT NULL,
  user_agent TEXT,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  UNIQUE(user_id, endpoint)
);

-- RLS: Profiles
ALTER TABLE public.profiles ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Users can view own profile"
  ON public.profiles FOR SELECT
  USING (auth.uid() = id);

CREATE POLICY "Users can update own profile"
  ON public.profiles FOR UPDATE
  USING (auth.uid() = id);

-- RLS: Push subscriptions
ALTER TABLE public.push_subscriptions ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Users can view own subscriptions"
  ON public.push_subscriptions FOR SELECT
  USING (auth.uid() = user_id);

CREATE POLICY "Users can insert own subscriptions"
  ON public.push_subscriptions FOR INSERT
  WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users can delete own subscriptions"
  ON public.push_subscriptions FOR DELETE
  USING (auth.uid() = user_id);
```
