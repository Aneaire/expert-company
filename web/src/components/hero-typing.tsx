"use client"

import { TypingText } from "@/components/typing-text"

export function HeroTyping() {
  return (
    <>
      Transform your business with{" "}
      <span className="text-brand">
        <TypingText
          phrases={[
            "proven frameworks",
            "automation solutions",
            "digital marketing that scales",
            "smarter staffing solutions",
          ]}
        />
      </span>
    </>
  )
}
