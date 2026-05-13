# User Roles

## 1. Role List

| Role | Description | User Type | Notes |
|---|---|---|---|
| Admin | Full system access. Can view and manage all users. | Internal | First user in Supabase project; promote additional users as needed |
| Authenticated User | Standard user with access to own data and protected routes. | External | Default role for all users who register or sign in |
| Guest | Unauthenticated visitor. Can view public pages only. | External | Landing page and auth pages only |

## 2. Permission Matrix

| Feature / Resource | Admin | Authenticated User | Guest | Notes |
|---|---|---|---|---|
| View landing page | Yes | Yes | Yes | Public route |
| View auth pages | Yes | Yes | Yes | Redirects to dashboard if already authenticated |
| View dashboard | Yes | Yes | No | Protected route |
| View own profile | Yes | Yes | No | Each user sees their own profile |
| Edit own profile | Yes | Yes | No | Display name, avatar URL, preferences |
| Delete own account | Yes | Yes | No | Cascades to profile and push subscriptions |
| View all users | Yes | No | No | Admin-only |
| Manage user roles | Yes | No | No | Admin promotes/demotes users |
| Subscribe to push notifications | Yes | Yes | No | Per-user browser subscription |
| Receive push notifications | Yes | Yes | No | Delivered to subscribed browsers |
| Trigger push notifications | Yes | No | No | Admin sends notifications to all users |

## 3. Access Boundary

Clarify whether access is:

- **user-level**: Primary access model. Each user owns their profile, push subscriptions, and data.
- **team-level**: Not in foundation scope. Downstream projects add team management.
- **project-level**: Not in foundation scope.
- **organization-level**: Not in foundation scope.
- **tenant-level**: Not in foundation scope. Foundation is single-tenant per deployment.
- **public/private**: Landing page is public. Dashboard and profile are private (authenticated only).

### Access Model Summary

- All authenticated users have access to protected routes (dashboard, profile)
- Users can only view and edit their own data
- Admin role has elevated privileges to manage all users
- Row Level Security (RLS) in Supabase enforces these rules at the database level
- Server-side route protection via Next.js middleware and Supabase session validation
