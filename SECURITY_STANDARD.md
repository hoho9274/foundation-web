# Security Standard

## 1. Security Principle

Security must be considered from the beginning, even in POC. POC may use simplified controls, but security assumptions must be documented.

## 2. Secret Management

Never commit:

- `.env`
- API keys
- private keys
- access tokens
- refresh tokens
- passwords
- signing certificates
- provisioning profiles
- keystore files
- production credentials

Use:

- `.env.example` for required variable names
- GitHub Actions secrets for CI/CD
- cloud secret manager for production if applicable
- separate credentials for local, staging, and production

## 3. Authentication

Clarify:

- Is login required?
- Who can register?
- Is invite-only access required?
- Is SSO required?
- Is MFA required?
- Are guests allowed?

## 4. Authorization

Define:

- user roles
- permissions
- resource ownership
- admin override
- project / organization / tenant boundaries
- field-level or record-level control if required

## 5. Data Protection

Clarify whether the system handles:

- personal data
- financial data
- health data
- children’s data
- location data
- confidential business data
- government / regulated data

For sensitive data:

- minimize collection
- document consent requirements
- encrypt where appropriate
- define retention and deletion policy
- restrict export
- log access if required

## 6. Input Validation

Validate:

- API requests
- form inputs
- file uploads
- URL parameters
- webhook payloads
- third-party data

## 7. Web Security

For web applications, consider:

- HTTPS
- secure cookies
- CSRF protection if applicable
- XSS prevention
- CORS policy
- security headers
- rate limiting
- file upload restrictions

## 8. Mobile Security

For mobile apps, consider:

- secure storage
- permission descriptions
- token refresh handling
- app signing
- jailbreak/root limitations if required
- data safety disclosure

## 9. Audit Trail

For serious MVP / production systems, define audit events for:

- login
- logout
- failed login
- create / edit / delete
- permission changes
- export
- payment changes
- AI actions
- admin actions

## 10. Production Security Checklist

- [ ] Secrets protected
- [ ] Authentication implemented
- [ ] Authorization implemented
- [ ] Input validation implemented
- [ ] Error responses sanitized
- [ ] Sensitive data reviewed
- [ ] Audit log considered
- [ ] Rate limiting considered
- [ ] Dependency vulnerability check completed
- [ ] Production environment separated
