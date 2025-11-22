'use client'

import { SignIn, SignUp } from '@clerk/nextjs'
import { useState } from 'react'

export default function AuthPage() {
  const [isSignIn, setIsSignIn] = useState(true)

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