# Permission Model

## 1. Access Model

- [ ] No login
- [x] Basic login (authenticated vs unauthenticated)
- [x] Role-based access control (user vs admin)
- [ ] Attribute-based access control
- [ ] Tenant / organization-level access
- [ ] Project-level access
- [ ] Field-level access

## 2. Role Matrix

| Resource / Action | Admin | Authenticated User | Guest |
|---|---|---|---|
| View landing page | Yes | Yes | Yes |
| View auth pages | Yes | Yes | Yes |
| View dashboard | Yes | Yes | No |
| View own profile | Yes | Yes | No |
| Edit own profile | Yes | Yes | No |
| Delete own account | Yes | Yes | No |
| View all users | Yes | No | No |
| Manage user roles | Yes | No | No |
| Subscribe to push notifications | Yes | Yes | No |
| View own push subscriptions | Yes | Yes | No |
| Delete own push subscriptions | Yes | Yes | No |
| Send push to all users | Yes | No | No |
| Export data | Yes | No | No |

## 3. Permission Rules

- **Authentication gate**: All routes under `/(dashboard)` require a valid Supabase session. Unauthenticated users are redirected to `/login`.
- **Ownership rule**: Users can only access their own profile and push subscriptions. This is enforced at the database level via Supabase Row Level Security (RLS) policies and verified at the application level.
- **Admin role**: The `is_admin` flag on the profile determines admin access. The first user can be promoted to admin via the Supabase dashboard SQL editor. Admin status is checked in middleware and server actions.
- **Idempotent subscriptions**: Push subscription upsert by `(user_id, endpoint)` unique constraint prevents duplicate subscriptions.
- **Cascade delete**: Deleting a user cascades to their profile and push subscriptions.

## 4. Audit Requirements

- Authentication events (login, logout, failed login) are logged by Supabase Auth
- Admin actions (user management, broadcast notifications) should be logged
- Profile updates track `updated_at` timestamps
- For production deployments, add an audit_log table for sensitive actions
