import { features } from './features';

/**
 * Reserved URL prefixes for a later application. They are not public routes
 * in this static preview and must not appear in marketing navigation.
 */
export const futureAppPrefixes = {
  auth: '/account/',
  learn: '/learn/',
  certificates: '/certificates/',
  admin: '/admin/',
} as const;

/**
 * Attachment points the public site already exposes:
 * - course and offering IDs on marketing pages
 * - enrollment closed flags
 * - shared design tokens
 *
 * Later work can mount application routes beside the static site.
 * This module does not implement those features.
 */
export const platformSeams = {
  publicSite: 'static-marketing',
  applicationBoundary: 'src/platform',
  designTokens: 'src/styles/tokens.css',
  publicContent: ['src/data', 'src/i18n'],
  reservedPrefixes: futureAppPrefixes,
  features,
} as const;
