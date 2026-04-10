"use client"

import { useState, useEffect, useCallback } from "react"

interface TypingTextProps {
  phrases: string[]
  typingSpeed?: number
  deletingSpeed?: number
  pauseDuration?: number
  className?: string
}

export function TypingText({
  phrases,
  typingSpeed = 80,
  deletingSpeed = 40,
  pauseDuration = 2000,
  className,
}: TypingTextProps) {
  const [displayText, setDisplayText] = useState("")
  const [phraseIndex, setPhraseIndex] = useState(0)
  const [isDeleting, setIsDeleting] = useState(false)
  const [isPaused, setIsPaused] = useState(false)

  const tick = useCallback(() => {
    const currentPhrase = phrases[phraseIndex]

    if (isPaused) return

    if (!isDeleting) {
      if (displayText.length < currentPhrase.length) {
        setDisplayText(currentPhrase.slice(0, displayText.length + 1))
      } else {
        setIsPaused(true)
        setTimeout(() => {
          setIsPaused(false)
          setIsDeleting(true)
        }, pauseDuration)
      }
    } else {
      if (displayText.length > 0) {
        setDisplayText(currentPhrase.slice(0, displayText.length - 1))
      } else {
        setIsDeleting(false)
        setPhraseIndex((prev) => (prev + 1) % phrases.length)
      }
    }
  }, [displayText, phraseIndex, isDeleting, isPaused, phrases, pauseDuration])

  useEffect(() => {
    const speed = isDeleting ? deletingSpeed : typingSpeed
    const timer = setTimeout(tick, speed)
    return () => clearTimeout(timer)
  }, [tick, isDeleting, deletingSpeed, typingSpeed])

  return (
    <span className={className}>
      {/* Grid overlaps all phrases in one cell; tallest sets the height */}
      <span className="grid">
        {phrases.map((phrase) => (
          <span
            key={phrase}
            className="invisible col-start-1 row-start-1"
            aria-hidden="true"
          >
            {phrase}
          </span>
        ))}
        <span className="col-start-1 row-start-1">
          {displayText}
          <span className="inline-block w-[3px] h-[1em] bg-brand ml-1 align-middle animate-pulse" />
        </span>
      </span>
    </span>
  )
}
