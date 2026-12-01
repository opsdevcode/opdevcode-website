export const SCRIPT_URL: string
export const EVENTS: readonly string[]
export const PRODUCTS: readonly string[]
export const SOURCE_SURFACES: readonly string[]
export const CTAS: readonly string[]
export const PROOF_TYPES: readonly string[]
export const DESTINATION_PRODUCTS: readonly string[]
export const PROPERTY_KEYS: readonly string[]
export const FORBIDDEN_KEYS: readonly string[]
export const TRACKED_HOSTS: readonly string[]
export const ALLOWED_DOMAINS: string[]
export const UMAMI_BEFORE_SEND_NAME: string
export const EVAL_QUERY_REF_KEY: string
export const EVAL_REF_VALUE_RE: RegExp
export const EVAL_REF_EXACT_RE: RegExp
export const UMAMI_SANITIZE_INLINE: string
export function allowedDomainsAttr(): string
export function analyticsBuildEnabled(env?: NodeJS.ProcessEnv): boolean
export function trackerEnabled(hostname: string, env?: NodeJS.ProcessEnv): boolean
export function sourceSurfaceFromPath(pathname: string): string
export function stripEvalRefParams(params: URLSearchParams): URLSearchParams
export function sanitizeAnalyticsHref(raw: string, base?: string): string
export function sanitizeAnalyticsPayload(
  type: string,
  payload: Record<string, unknown> | null | undefined
): Record<string, unknown> | null | undefined
export function captureAndStripEvalRefFromLocation(
  loc?: Location,
  hist?: History,
  store?: Storage
): boolean
export function buildEvent(
  name: string,
  properties: Record<string, string>
): { name: string; properties: Record<string, string> } | null
export function inferPublicEvent(
  href: string,
  pathname: string
): { name: string; properties: Record<string, string> } | null
