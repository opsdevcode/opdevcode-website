import catalogBundle from '@/data/integration-catalog.v0.json'

export const INTEGRATIONS_HREF = '/integrations'
export const INTEGRATIONS_DEVELOP_HREF = '/integrations/develop'

export type IntegrationClassification = 'official' | 'partner' | 'community'
export type IntegrationKind = 'mint' | 'composition'
export type IntegrationMaturity = 'experimental' | 'preview' | 'stable'
export type IntegrationVerification =
  'verified' | 'conformance-tested' | 'documented' | 'sandbox-reproduced'

export type IntegrationProduct = 'repave' | 'overpass' | 'toll' | 'dispatch' | 'mint' | 'lantern'

export type IntegrationLink = {
  label: string
  url: string
}

export type IntegrationEvidenceRef = {
  kind: 'command' | 'artifact' | 'script'
  label: string
  ref: string
}

export type IntegrationVerificationStatus = 'metadata_only' | 'referenced' | 'reproducible'

export type IntegrationCatalogEntry = {
  id: string
  kind: IntegrationKind
  name: string
  summary: string
  classification: IntegrationClassification
  maintainer: { name: string; url?: string }
  maturity: IntegrationMaturity
  verification: IntegrationVerification
  verification_status: IntegrationVerificationStatus
  /** Composition calls a product-native API on an OpsDevCode product host. */
  productNative?: boolean
  visibility: 'public'
  evidence?: IntegrationEvidenceRef[]
  products: IntegrationProduct[]
  categories: string[]
  technologies: string[]
  capabilities: string[]
  docs?: IntegrationLink[]
  install?: IntegrationLink[]
  developerOnboardingHref?: string
  mintIdentity?: string
  executionSupport?: string
  phases?: string[]
  targetKinds?: string[]
  version?: string
}

export type IntegrationCatalogBundle = {
  schema: 'opsdevcode.integration-catalog/v0'
  version: 'v0'
  mintRegistryPin: { repository: string; tag: string }
  entries: IntegrationCatalogEntry[]
}

const bundle = catalogBundle as IntegrationCatalogBundle

export const INTEGRATION_CATALOG: IntegrationCatalogBundle = bundle

export const INTEGRATION_ENTRIES: readonly IntegrationCatalogEntry[] = bundle.entries

export function integrationById(id: string): IntegrationCatalogEntry | undefined {
  return INTEGRATION_ENTRIES.find((entry) => entry.id === id)
}

export const INTEGRATION_PRODUCTS = [
  'repave',
  'overpass',
  'toll',
  'dispatch',
  'mint',
  'lantern',
] as const satisfies readonly IntegrationProduct[]

export const INTEGRATION_CLASSIFICATIONS = ['official', 'partner', 'community'] as const

export function formatLabel(value: string): string {
  return value
    .split(/[-_]/)
    .filter(Boolean)
    .map((part) => part.charAt(0).toUpperCase() + part.slice(1))
    .join(' ')
}
