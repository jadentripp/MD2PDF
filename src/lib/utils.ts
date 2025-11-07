import { type ClassValue, clsx } from "clsx"
import { twMerge } from "tailwind-merge"
import removeMd from "remove-markdown"

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}

// Convert markdown to plain text (strip markdown syntax)
export function markdownToPlainText(markdown: string): string {
  return removeMd(markdown).trim()
}
