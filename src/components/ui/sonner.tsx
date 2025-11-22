"use client"

import {
  CircleCheckIcon,
  InfoIcon,
  Loader2Icon,
  OctagonXIcon,
  TriangleAlertIcon,
} from "lucide-react"
import { useTheme } from "next-themes"
import { Toaster as Sonner, type ToasterProps } from "sonner"

const Toaster = ({ ...props }: ToasterProps) => {
  const { theme = "system" } = useTheme()

  return (
    <Sonner
      theme={theme as ToasterProps["theme"]}
      className="toaster group"
      icons={{
        success: <CircleCheckIcon className="size-4" />,
        info: <InfoIcon className="size-4" />,
        warning: <TriangleAlertIcon className="size-4" />,
        error: <OctagonXIcon className="size-4" />,
        loading: <Loader2Icon className="size-4 animate-spin" />,
      }}
      style={
        {
          "--normal-bg": "hsl(var(--background) / 0.95)",
          "--normal-text": "hsl(var(--foreground))",
          "--normal-border": "hsl(var(--border) / 0.5)",
          "--border-radius": "var(--radius)",
          "--success-bg": "hsl(142 76% 36% / 0.15)",
          "--success-border": "hsl(142 76% 36% / 0.3)",
          "--success-text": "hsl(142 76% 36%)",
          "--error-bg": "hsl(0 84% 60% / 0.15)",
          "--error-border": "hsl(0 84% 60% / 0.3)",
          "--error-text": "hsl(0 84% 60%)",
          "--info-bg": "hsl(199 89% 48% / 0.15)",
          "--info-border": "hsl(199 89% 48% / 0.3)",
          "--info-text": "hsl(199 89% 48%)",
        } as React.CSSProperties
      }
      {...props}
    />
  )
}

export { Toaster }
