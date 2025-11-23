'use client'

import { SignIn, SignUp, useUser, UserButton } from '@clerk/nextjs'
import { useState } from 'react'

export default function AuthPage() {
  const { user, isLoaded } = useUser()
  const [isSignIn, setIsSignIn] = useState(true)

  if (!isLoaded) {
    return (
      <div className="min-h-screen bg-slate-950 flex items-center justify-center p-4">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-purple-500 mx-auto mb-4"></div>
          <p className="text-slate-400">Loading...</p>
        </div>
      </div>
    )
  }

  if (user) {
    // User is signed in - show account info and logout
    return (
      <div className="min-h-screen bg-slate-950 flex items-center justify-center p-4">
        <div className="w-full max-w-md">
          <div className="text-center mb-8">
            <h1 className="text-2xl font-bold text-white mb-2">Welcome Back!</h1>
            <p className="text-slate-400">You are currently signed in</p>
          </div>

          <div className="bg-slate-900/50 backdrop-blur-sm rounded-2xl border border-white/10 p-6 mb-6">
            <div className="flex items-center justify-center mb-4">
              <UserButton
                appearance={{
                  elements: {
                    avatarBox: 'w-16 h-16',
                    userButtonPopoverCard: 'bg-slate-900 border-slate-700',
                    userButtonPopoverText: 'text-white',
                    userButtonPopoverActionButton: 'text-white hover:bg-slate-800',
                    userButtonPopoverActionButtonText: 'text-white',
                    userButtonPopoverFooter: 'border-slate-700'
                  }
                }}
              />
            </div>
            <div className="text-center">
              <h3 className="text-white font-semibold text-lg mb-1">
                {user.firstName || user.username || 'User'}
              </h3>
              <p className="text-slate-400 text-sm mb-2">{user.primaryEmailAddress?.emailAddress}</p>
              {user.publicMetadata?.role === 'admin' ? (
                <span className="inline-block bg-purple-500/20 text-purple-400 text-xs px-2 py-1 rounded-full">
                  Admin Access
                </span>
              ) : (
                <span className="inline-block bg-slate-500/20 text-slate-400 text-xs px-2 py-1 rounded-full">
                  Standard Access
                </span>
              )}
              {user.publicMetadata?.role !== 'admin' && (
                <p className="text-slate-500 text-xs mt-2">
                  Contact administrator for admin access
                </p>
              )}
            </div>
          </div>

          <div className="text-center">
            {user.publicMetadata?.role === 'admin' && (
              <button
                onClick={() => window.location.href = '/admin/generate-blogs'}
                className="w-full bg-gradient-to-r from-purple-600 to-cyan-600 hover:from-purple-700 hover:to-cyan-700 text-white px-6 py-3 rounded-xl font-semibold shadow-lg hover:shadow-purple-500/25 transition-all duration-300 mb-4"
              >
                Go to Admin Panel
              </button>
            )}
            <button
              onClick={() => window.location.href = '/'}
              className="w-full border border-white/20 text-white hover:bg-white/10 backdrop-blur-sm px-6 py-3 rounded-xl font-semibold transition-all duration-300"
            >
              Back to Homepage
            </button>
          </div>
        </div>
      </div>
    )
  }

  // User is not signed in - show sign in/up forms
  return (
    <div className="min-h-screen bg-slate-950 flex items-center justify-center p-4">
      <div className="w-full max-w-md">
        <div className="text-center mb-8">
          <h1 className="text-2xl font-bold text-white mb-2">
            {isSignIn ? 'Welcome Back' : 'Create Account'}
          </h1>
          <p className="text-slate-400">
            {isSignIn ? 'Sign in to access admin features' : 'Sign up to get started'}
          </p>
        </div>

        {isSignIn ? (
          <SignIn
            appearance={{
              baseTheme: undefined,
              variables: {
                colorPrimary: '#8b5cf6', // purple-500
                colorBackground: '#0f172a', // slate-900
                colorInputBackground: '#1e293b', // slate-800
                colorInputText: '#f1f5f9', // slate-100
                colorText: '#f1f5f9', // slate-100
                borderRadius: '0.5rem'
              },
              elements: {
                formButtonPrimary: 'bg-gradient-to-r from-purple-600 to-cyan-600 hover:from-purple-700 hover:to-cyan-700',
                card: 'bg-slate-900/50 backdrop-blur-sm border border-white/10',
                headerTitle: 'text-white',
                headerSubtitle: 'text-slate-400',
                socialButtonsBlockButton: 'bg-slate-800 border-slate-700 text-white hover:bg-slate-700',
                formFieldInput: 'bg-slate-800 border-slate-700 text-white placeholder:text-slate-500',
                formFieldLabel: 'text-slate-300',
                footerActionLink: 'text-purple-400 hover:text-purple-300',
                dividerLine: 'bg-slate-700',
                dividerText: 'text-slate-400'
              }
            }}
          />
        ) : (
          <SignUp
            appearance={{
              baseTheme: undefined,
              variables: {
                colorPrimary: '#8b5cf6', // purple-500
                colorBackground: '#0f172a', // slate-900
                colorInputBackground: '#1e293b', // slate-800
                colorInputText: '#f1f5f9', // slate-100
                colorText: '#f1f5f9', // slate-100
                borderRadius: '0.5rem'
              },
              elements: {
                formButtonPrimary: 'bg-gradient-to-r from-purple-600 to-cyan-600 hover:from-purple-700 hover:to-cyan-700',
                card: 'bg-slate-900/50 backdrop-blur-sm border border-white/10',
                headerTitle: 'text-white',
                headerSubtitle: 'text-slate-400',
                socialButtonsBlockButton: 'bg-slate-800 border-slate-700 text-white hover:bg-slate-700',
                formFieldInput: 'bg-slate-800 border-slate-700 text-white placeholder:text-slate-500',
                formFieldLabel: 'text-slate-300',
                footerActionLink: 'text-purple-400 hover:text-purple-300',
                dividerLine: 'bg-slate-700',
                dividerText: 'text-slate-400'
              }
            }}
          />
        )}

        <div className="text-center mt-6">
          <button
            onClick={() => setIsSignIn(!isSignIn)}
            className="text-purple-400 hover:text-purple-300 text-sm"
          >
            {isSignIn ? "Don't have an account? Sign up" : "Already have an account? Sign in"}
          </button>
        </div>
      </div>
    </div>
  )
}