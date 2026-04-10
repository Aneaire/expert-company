'use client'

import { SignIn, SignUp, useUser, UserButton } from '@clerk/nextjs'
import { useState } from 'react'

export default function AuthPage() {
  const { user, isLoaded } = useUser()
  const [isSignIn, setIsSignIn] = useState(true)

  if (!isLoaded) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center p-4">
        <div className="text-center">
          <div className="w-8 h-8 border-2 border-brand border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
          <p className="text-muted-foreground text-sm">Loading...</p>
        </div>
      </div>
    )
  }

  if (user) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center p-4">
        <div className="w-full max-w-md">
          <div className="text-center mb-8">
            <h1 className="font-display text-2xl font-bold text-foreground mb-2">Welcome Back!</h1>
            <p className="text-muted-foreground">You are currently signed in</p>
          </div>

          <div className="border border-border bg-surface p-6 mb-6">
            <div className="flex items-center justify-center mb-4">
              <UserButton
                appearance={{
                  elements: {
                    avatarBox: 'w-16 h-16',
                  }
                }}
              />
            </div>
            <div className="text-center">
              <h3 className="text-foreground font-semibold text-lg mb-1">
                {user.firstName || user.username || 'User'}
              </h3>
              <p className="text-muted-foreground text-sm mb-2">{user.primaryEmailAddress?.emailAddress}</p>
              {user.publicMetadata?.role === 'admin' ? (
                <span className="inline-block bg-brand/15 text-brand text-xs px-3 py-1 font-medium">
                  Admin Access
                </span>
              ) : (
                <span className="inline-block border border-border text-muted-foreground text-xs px-3 py-1">
                  Standard Access
                </span>
              )}
              {user.publicMetadata?.role !== 'admin' && (
                <p className="text-muted-foreground text-xs mt-2">
                  Contact administrator for admin access
                </p>
              )}
            </div>
          </div>

          <div className="space-y-3">
            {user.publicMetadata?.role === 'admin' && (
              <button
                onClick={() => window.location.href = '/admin/generate-blogs'}
                className="w-full bg-brand hover:bg-brand-hover text-primary-foreground px-6 py-3 font-semibold transition-colors duration-[var(--duration-fast)]"
              >
                Go to Admin Panel
              </button>
            )}
            <button
              onClick={() => window.location.href = '/'}
              className="w-full border border-border text-foreground hover:bg-surface px-6 py-3 font-semibold transition-colors duration-[var(--duration-fast)]"
            >
              Back to Homepage
            </button>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-background flex items-center justify-center p-4">
      <div className="w-full max-w-md">
        <div className="text-center mb-8">
          <h1 className="font-display text-2xl font-bold text-foreground mb-2">
            {isSignIn ? 'Welcome Back' : 'Create Account'}
          </h1>
          <p className="text-muted-foreground">
            {isSignIn ? 'Sign in to access admin features' : 'Sign up to get started'}
          </p>
        </div>

        {isSignIn ? (
          <SignIn
            appearance={{
              baseTheme: undefined,
              variables: {
                colorPrimary: 'oklch(0.55 0.22 27)',
                colorBackground: 'oklch(0.12 0.008 27)',
                colorInputBackground: 'oklch(0.16 0.007 27)',
                colorInputText: 'oklch(0.93 0.005 27)',
                colorText: 'oklch(0.93 0.005 27)',
                borderRadius: '0'
              },
              elements: {
                formButtonPrimary: 'bg-brand hover:bg-brand-hover',
                card: 'bg-background border border-border',
                headerTitle: 'text-foreground',
                headerSubtitle: 'text-muted-foreground',
                socialButtonsBlockButton: 'bg-surface border-border text-foreground hover:bg-secondary',
                formFieldInput: 'bg-surface border-border text-foreground placeholder:text-muted-foreground',
                formFieldLabel: 'text-muted-foreground',
                footerActionLink: 'text-brand hover:text-brand-hover',
                dividerLine: 'bg-border',
                dividerText: 'text-muted-foreground'
              }
            }}
          />
        ) : (
          <SignUp
            appearance={{
              baseTheme: undefined,
              variables: {
                colorPrimary: 'oklch(0.55 0.22 27)',
                colorBackground: 'oklch(0.12 0.008 27)',
                colorInputBackground: 'oklch(0.16 0.007 27)',
                colorInputText: 'oklch(0.93 0.005 27)',
                colorText: 'oklch(0.93 0.005 27)',
                borderRadius: '0'
              },
              elements: {
                formButtonPrimary: 'bg-brand hover:bg-brand-hover',
                card: 'bg-background border border-border',
                headerTitle: 'text-foreground',
                headerSubtitle: 'text-muted-foreground',
                socialButtonsBlockButton: 'bg-surface border-border text-foreground hover:bg-secondary',
                formFieldInput: 'bg-surface border-border text-foreground placeholder:text-muted-foreground',
                formFieldLabel: 'text-muted-foreground',
                footerActionLink: 'text-brand hover:text-brand-hover',
                dividerLine: 'bg-border',
                dividerText: 'text-muted-foreground'
              }
            }}
          />
        )}

        <div className="text-center mt-6">
          <button
            onClick={() => setIsSignIn(!isSignIn)}
            className="text-brand hover:text-brand-hover text-sm transition-colors duration-[var(--duration-fast)]"
          >
            {isSignIn ? "Don't have an account? Sign up" : "Already have an account? Sign in"}
          </button>
        </div>
      </div>
    </div>
  )
}
