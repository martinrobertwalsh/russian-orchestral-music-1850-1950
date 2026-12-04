/** Omit keys from public symphony labels while retaining the original work metadata. */
export function withoutSymphonyKey(value) {
  return value.replace(/(\b(?:symphon(?:y|ie|ia)|sinfonia)(?:\s+no\.?\s*\d+)?)\s+in\s+[A-G](?:(?:[♭♯]|[-.\s]*(?:flat|sharp)\b)(?:\s+(?:major|minor)\b)?|\s+(?:major|minor)\b|(?=\s*(?:[.,:;()"'“”‘’–—]|$)))/gi, '$1');
}
