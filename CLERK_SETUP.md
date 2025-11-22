# Clerk Authentication Setup

## Prerequisites
1. Create a Clerk account at [clerk.com](https://clerk.com)
2. Create a new application in your Clerk dashboard

## Environment Variables
Add the following to your `.env.local` file:

```bash
# Clerk Authentication
NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY=pk_test_your_publishable_key_here
CLERK_SECRET_KEY=sk_test_your_secret_key_here

# Optional Clerk URLs
NEXT_PUBLIC_CLERK_SIGN_IN_URL=/auth
NEXT_PUBLIC_CLERK_SIGN_UP_URL=/auth
NEXT_PUBLIC_CLERK_SIGN_IN_FORCE_REDIRECT_URL=/
NEXT_PUBLIC_CLERK_SIGN_UP_FORCE_REDIRECT_URL=/
```

## Setting Admin Role
1. In your Clerk dashboard, go to Users
2. Select a user and go to their profile
3. In the "Metadata" section, add:
   ```json
   {
     "role": "admin"
   }
   ```
4. Save the changes

## Features
- `/auth` page for sign-in/sign-up
- Admin-only access to `/admin/*` routes
- "Create New Blog" button only visible to admin users
- User profile management in header

## Testing
1. Start the development server: `bun dev`
2. Visit `/auth` to sign in/sign up
3. Set a user's role to "admin" in Clerk dashboard
4. Visit `/blogs` to see the admin button appear
5. Try accessing `/admin/generate-blogs` directly (should redirect to auth if not logged in)