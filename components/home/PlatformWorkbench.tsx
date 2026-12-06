'use client'

import Image from 'next/image'
import { useCallback, useId, useState } from 'react'
import {
  PLATFORM_BENCH_PRODUCTS,
  PLATFORM_BENCH_SLUGS,
  type PlatformBenchProduct,
} from '@/lib/platform-bench-data'

function BenchDetail({ product }: { product: PlatformBenchProduct | null }) {
  if (!product) {
    return (
      <>
        <p className="bench-detail-title">Select a product on the bench</p>
        <p className="bench-detail-body">
          Each node is independently deployable. Dashed paths show illustrative evidence routes —
          not required integrations.
        </p>
      </>
    )
  }
  return (
    <>
      <p className="bench-detail-title">{product.label}</p>
      <p className="bench-detail-body">{product.responsibility}</p>
      <p className="bench-detail-meta">
        <strong>Independent adoption:</strong> {product.adoption}
      </p>
      <p className="bench-detail-label">Illustrative relationships</p>
      <ul className="bench-detail-list bench-detail-list--illus">
        {product.illustrative.map((line) => (
          <li key={line}>{line}</li>
        ))}
      </ul>
      <p className="bench-detail-label">Implemented public surfaces</p>
      <ul className="bench-detail-list bench-detail-list--impl">
        {product.implemented.map((line) => (
          <li key={line}>{line}</li>
        ))}
      </ul>
    </>
  )
}

export default function PlatformWorkbench() {
  const titleId = useId()
  const [selected, setSelected] = useState<string | null>(null)
  const [pathsOn, setPathsOn] = useState(true)
  const product = selected ? PLATFORM_BENCH_PRODUCTS[selected] : null

  const onSelect = useCallback((slug: string) => {
    setSelected(slug)
  }, [])

  return (
    <div className="platform-workbench" aria-labelledby={titleId}>
      <MotionToolbar pathsOn={pathsOn} onTogglePaths={() => setPathsOn((v) => !v)} />
      <h2 id={titleId} className="visually-hidden">
        Optional platform bench — illustrative demonstration
      </h2>
      <svg
        className="platform-workbench__svg platform-workbench__svg--desktop"
        viewBox="0 0 640 380"
        role="img"
        aria-hidden={false}
        aria-labelledby={titleId}
      >
        <rect width="640" height="380" fill="#121614" />
        <g
          className="platform-workbench__paths"
          stroke="#c4841a"
          strokeWidth="1.4"
          fill="none"
          opacity={pathsOn ? 0.55 : 0}
          strokeDasharray="6 4"
        >
          <path d="M95 95 C200 70 280 70 320 95" />
          <path d="M545 130 C480 200 420 240 320 270" />
          <path d="M95 285 C200 310 280 310 320 285" />
        </g>
        {PLATFORM_BENCH_SLUGS.map((slug) => benchNodeDesktop(slug, selected, onSelect))}
        <circle cx="320" cy="175" r="34" fill="#1a1f1c" stroke="#3a423c" strokeWidth="1" />
        <text
          x="320"
          y="172"
          textAnchor="middle"
          fill="#9aa095"
          fontSize="8"
          fontFamily="IBM Plex Mono, monospace"
        >
          YOUR
        </text>
        <text
          x="320"
          y="184"
          textAnchor="middle"
          fill="#9aa095"
          fontSize="8"
          fontFamily="IBM Plex Mono, monospace"
        >
          SCOPE
        </text>
        <text
          x="320"
          y="365"
          textAnchor="middle"
          fill="#9aa095"
          fontSize="8"
          fontFamily="IBM Plex Mono, monospace"
        >
          ILLUSTRATIVE DEMO · NOT LIVE DATA
        </text>
      </svg>
      <div className="platform-workbench__mobile-nodes" role="list">
        {PLATFORM_BENCH_SLUGS.map((slug) => (
          <MobileNode key={slug} slug={slug} selected={selected === slug} onSelect={onSelect} />
        ))}
      </div>
      <div className="bench-detail" aria-live="polite">
        <BenchDetail product={product} />
      </div>
    </div>
  )
}

function MotionToolbar({
  pathsOn,
  onTogglePaths,
}: {
  pathsOn: boolean
  onTogglePaths: () => void
}) {
  return (
    <div className="platform-workbench__toolbar">
      <button
        type="button"
        className={`platform-workbench__chip${pathsOn ? ' is-on' : ''}`}
        aria-pressed={pathsOn}
        onClick={onTogglePaths}
      >
        Illustrative paths
      </button>
      <span className="platform-workbench__toolbar-note">LABELED DEMO</span>
    </div>
  )
}

function MobileNode({
  slug,
  selected,
  onSelect,
}: {
  slug: string
  selected: boolean
  onSelect: (s: string) => void
}) {
  const p = PLATFORM_BENCH_PRODUCTS[slug]
  return (
    <button
      type="button"
      role="listitem"
      className={`platform-workbench__mobile-node${selected ? ' is-selected' : ''}`}
      style={{ borderColor: p.accent }}
      onClick={() => onSelect(slug)}
      aria-label={`Show ${p.label} engineering scope`}
    >
      <Image src={`/brand/mark-${slug}.svg`} alt="" width={24} height={24} />
      <span>{p.label}</span>
    </button>
  )
}

const DESKTOP_POSITIONS: Record<string, { x: number; y: number; w: number; h: number }> = {
  mint: { x: 95, y: 95, w: 96, h: 60 },
  repave: { x: 320, y: 75, w: 104, h: 64 },
  overpass: { x: 545, y: 130, w: 96, h: 60 },
  toll: { x: 545, y: 250, w: 96, h: 60 },
  dispatch: { x: 95, y: 285, w: 96, h: 60 },
  lantern: { x: 320, y: 285, w: 104, h: 64 },
}

function benchNodeDesktop(slug: string, selected: string | null, onSelect: (s: string) => void) {
  const p = PLATFORM_BENCH_PRODUCTS[slug]
  const pos = DESKTOP_POSITIONS[slug]
  const active = selected === slug
  return (
    <g
      key={slug}
      transform={`translate(${pos.x} ${pos.y})`}
      className="platform-workbench__node"
      style={{ cursor: 'pointer' }}
      onClick={() => onSelect(slug)}
      onKeyDown={(e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault()
          onSelect(slug)
        }
      }}
      role="button"
      tabIndex={0}
      aria-label={`Show ${p.label} engineering scope`}
    >
      <rect
        x={-pos.w / 2}
        y={-pos.h / 2}
        width={pos.w}
        height={pos.h}
        fill="#1a1f1c"
        stroke={p.accent}
        strokeWidth={active ? 3 : 2}
      />
      <image href={`/brand/mark-${slug}.svg`} x={-14} y={-14} width={28} height={28} />
      <text
        y={pos.h / 2 - 8}
        textAnchor="middle"
        fill="#e8e4db"
        fontSize="11"
        fontFamily="IBM Plex Sans, sans-serif"
      >
        {p.label}
      </text>
    </g>
  )
}
