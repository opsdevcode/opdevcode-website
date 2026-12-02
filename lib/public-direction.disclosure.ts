/**
 * Disclosure process labels. Pages and the public payload must not import this
 * module. Classification tokens must not appear in client JS, RSC payloads,
 * metadata, or `out/`.
 */

export const DISCLOSURE_LEVELS = ['PUBLIC', 'CONTROLLED', 'PRIVATE'] as const
export type DisclosureLevel = (typeof DISCLOSURE_LEVELS)[number]

/** Anything not explicitly allowlisted stays here. */
export const DEFAULT_DISCLOSURE: DisclosureLevel = 'PRIVATE'

/** The only classification that may appear on public routes. */
export const SHIPPED_DISCLOSURE: DisclosureLevel = 'PUBLIC'
