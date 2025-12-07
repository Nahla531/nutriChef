/**
 * Sanitizes user input by removing HTML tags and dangerous characters
 * @param input - Raw user input string
 * @param maxLength - Maximum allowed length (default: 200)
 * @returns Sanitized string safe for API calls
 */
export function sanitizeInput(
  input: string | null | undefined,
  maxLength: number = 200
): string {
  if (!input) {
    return ''
  }

  let sanitized = input.trim()

  sanitized = sanitized.replace(/<[^>]*>/g, '')

  sanitized = sanitized.replace(/javascript:/gi, '')
  sanitized = sanitized.replace(/on\w+\s*=/gi, '')

  sanitized = sanitized.replace(/[\x00-\x1F\x7F]/g, '')

  if (sanitized.length > maxLength) {
    sanitized = sanitized.substring(0, maxLength)
  }

  return sanitized
}

/**
 * Sanitizes a list of ingredient names (comma-separated)
 * @param input - Comma-separated ingredient names
 * @param maxLength - Maximum length per ingredient (default: 50)
 *   Note: The HTML input allows 500 chars total (for multiple ingredients),
 *   but each individual ingredient is limited to this maxLength.
 * @returns Array of sanitized ingredient names
 */
export function sanitizeIngredientList(
  input: string | null | undefined,
  maxLength: number = 50
): string[] {
  if (!input) {
    return []
  }

  return input
    .split(',')
    .map((item) => sanitizeInput(item.trim(), maxLength))
    .filter((item) => item.length > 0)
}

