'use client'

import Link from 'next/link'
import { useMemo, useState } from 'react'
import {
  INTEGRATION_CLASSIFICATIONS,
  INTEGRATION_PRODUCTS,
  type IntegrationCatalogEntry,
  type IntegrationClassification,
  type IntegrationProduct,
  formatLabel,
} from '@/lib/integration-catalog'

type Props = {
  entries: readonly IntegrationCatalogEntry[]
}

function matchesQuery(entry: IntegrationCatalogEntry, query: string): boolean {
  const haystack = [
    entry.name,
    entry.summary,
    entry.id,
    entry.mintIdentity ?? '',
    entry.classification,
    entry.maturity,
    entry.verification,
    entry.verification_status,
    entry.productNative ? 'product native' : '',
    ...entry.products,
    ...entry.categories,
    ...entry.technologies,
    ...entry.capabilities,
  ]
    .join(' ')
    .toLowerCase()
  return haystack.includes(query)
}

export default function IntegrationCatalogDirectory({ entries }: Props) {
  const [query, setQuery] = useState('')
  const [product, setProduct] = useState<IntegrationProduct | 'all'>('all')
  const [category, setCategory] = useState<string>('all')
  const [classification, setClassification] = useState<IntegrationClassification | 'all'>('all')

  const categories = useMemo(() => {
    const values = new Set<string>()
    for (const entry of entries) {
      for (const item of entry.categories) values.add(item)
    }
    return [...values].sort()
  }, [entries])

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase()
    return entries.filter((entry) => {
      if (product !== 'all' && !entry.products.includes(product)) return false
      if (category !== 'all' && !entry.categories.includes(category)) return false
      if (classification !== 'all' && entry.classification !== classification) return false
      if (q && !matchesQuery(entry, q)) return false
      return true
    })
  }, [category, classification, entries, product, query])

  return (
    <div className="integration-catalog">
      <div className="integration-catalog__filters" role="search">
        <label className="integration-catalog__field">
          <span className="integration-catalog__label">Search</span>
          <input
            type="search"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder="Name, capability, technology…"
            autoComplete="off"
          />
        </label>
        <label className="integration-catalog__field">
          <span className="integration-catalog__label">Product</span>
          <select
            value={product}
            onChange={(event) => setProduct(event.target.value as typeof product)}
          >
            <option value="all">All products</option>
            {INTEGRATION_PRODUCTS.map((slug) => (
              <option key={slug} value={slug}>
                {formatLabel(slug)}
              </option>
            ))}
          </select>
        </label>
        <label className="integration-catalog__field">
          <span className="integration-catalog__label">Category</span>
          <select value={category} onChange={(event) => setCategory(event.target.value)}>
            <option value="all">All categories</option>
            {categories.map((item) => (
              <option key={item} value={item}>
                {formatLabel(item)}
              </option>
            ))}
          </select>
        </label>
        <label className="integration-catalog__field">
          <span className="integration-catalog__label">Classification</span>
          <select
            value={classification}
            onChange={(event) => setClassification(event.target.value as typeof classification)}
          >
            <option value="all">Official, partner, and community</option>
            {INTEGRATION_CLASSIFICATIONS.map((item) => (
              <option key={item} value={item}>
                {formatLabel(item)}
              </option>
            ))}
          </select>
        </label>
      </div>
      <p className="integration-catalog__count" aria-live="polite">
        {filtered.length} integration{filtered.length === 1 ? '' : 's'} shown
      </p>
      <ul className="integration-catalog__list">
        {filtered.map((entry) => (
          <li key={entry.id} className="integration-catalog__card">
            <div className="integration-catalog__card-head">
              <h2>
                <Link href={`/integrations/${entry.id}`}>{entry.name}</Link>
              </h2>
              <p className="integration-catalog__meta">
                <span className={`integration-badge integration-badge--${entry.classification}`}>
                  {formatLabel(entry.classification)}
                </span>
                <span className="integration-badge">{formatLabel(entry.kind)}</span>
                <span className="integration-badge">{formatLabel(entry.maturity)}</span>
                <span className="integration-badge">{formatLabel(entry.verification)}</span>
              </p>
            </div>
            <p>{entry.summary}</p>
            <p className="integration-catalog__tags">
              {entry.products.map((slug) => (
                <span key={slug} className="integration-tag">
                  {formatLabel(slug)}
                </span>
              ))}
              {entry.technologies.map((tech) => (
                <span key={tech} className="integration-tag integration-tag--tech">
                  {formatLabel(tech)}
                </span>
              ))}
            </p>
          </li>
        ))}
      </ul>
      {filtered.length === 0 ? (
        <p className="integration-catalog__empty">No integrations match these filters.</p>
      ) : null}
    </div>
  )
}
