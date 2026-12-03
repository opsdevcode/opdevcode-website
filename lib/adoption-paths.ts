/** Public adoption paths. These are independent choices, not a sequence or maturity ladder. */

export const ADOPTION_PATHS = [
  {
    id: 'language',
    name: 'Language-led',
    kicker: 'Mint · Alpha / Developer Preview',
    summary:
      'Install the governed automation language, compile intent offline, and stop at a plan. Mint does not require SpecMint or a domain runtime.',
    href: '/products/mint',
    cta: 'Open Mint',
    className: 'start-featured--language',
  },
  {
    id: 'product',
    name: 'Product-led',
    kicker: 'One product · independently adoptable',
    summary:
      'Start with Repave, Overpass, Toll, or Dispatch for the job in front of you. No Mint install. No required first product.',
    href: '/products',
    cta: 'Compare products',
    className: 'start-featured--product',
  },
  {
    id: 'platform',
    name: 'Platform-led',
    kicker: 'OpsDevCode Platform · invited access',
    summary:
      'Use several products together under Team or Growth. Composition is optional. This is not a bundle you must climb, and nothing here is generally available.',
    href: '/architecture',
    cta: 'Read architecture',
    className: 'start-featured--platform',
  },
] as const
