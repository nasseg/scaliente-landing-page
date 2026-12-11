/**
 * The AI Inbox is in closed beta, so the site presents it as such unless told otherwise. Set
 * NEXT_PUBLIC_INBOX_PUBLIC to "true" on the day the app opens it to everyone (INBOX_GA in customerPro):
 * the site then shows its price and its activation link.
 */
export const INBOX_PUBLIC = process.env.NEXT_PUBLIC_INBOX_PUBLIC === 'true';
