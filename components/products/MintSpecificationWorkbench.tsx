'use client'

import Link from 'next/link'
import { useCallback, useId, useState } from 'react'
import {
  MINT_BENCH_STAGES,
  type MintBenchStage,
  type MintBenchStageId,
} from '@/lib/mint-workbench-data'

function StageDetail({ stage }: { stage: MintBenchStage | null }) {
  if (!stage) {
    return (
      <>
        <p className="bench-detail-title">Select a pipeline stage</p>
        <p className="bench-detail-body">
          Walk specification → validation → compilation → artifacts → governed plan. Each step is
          offline and plan-only for this public fixture.
        </p>
      </>
    )
  }
  return (
    <>
      <p className="bench-detail-title">{stage.panelTitle}</p>
      <p className="bench-detail-body">{stage.detail}</p>
      <pre className="mint-workbench-code" tabIndex={0}>
        <code>{stage.code}</code>
      </pre>
      <p className="bench-detail-meta">
        <strong>Not execution:</strong> {stage.executionNote}
      </p>
    </>
  )
}

export default function MintSpecificationWorkbench() {
  const titleId = useId()
  const liveId = useId()
  const [selected, setSelected] = useState<MintBenchStageId>('spec')
  const stage = MINT_BENCH_STAGES.find((s) => s.id === selected) ?? null

  const onKey = useCallback(
    (id: MintBenchStageId) => (event: React.KeyboardEvent<HTMLButtonElement>) => {
      if (event.key === 'Enter' || event.key === ' ') {
        event.preventDefault()
        setSelected(id)
      }
    },
    [],
  )

  return (
    <div className="mint-spec-workbench platform-workbench" aria-labelledby={titleId}>
      <div className="platform-workbench__toolbar">
        <span className="platform-workbench__chip is-on">Verified fixture</span>
        <span className="platform-workbench__toolbar-note">PLAN-ONLY · NO MINT APPLY</span>
      </div>
      <h2 id={titleId} className="visually-hidden">
        Mint specification workbench — local-marker demonstration
      </h2>
      <ol className="mint-spec-workbench__rail" aria-label="Mint pipeline stages">
        {MINT_BENCH_STAGES.map((item, index) => {
          const active = item.id === selected
          return (
            <li key={item.id}>
              <button
                type="button"
                className={`mint-spec-workbench__stage${active ? ' is-active' : ''}`}
                aria-pressed={active}
                aria-describedby={active ? liveId : undefined}
                onClick={() => setSelected(item.id)}
                onKeyDown={onKey(item.id)}
              >
                <span className="mint-spec-workbench__stage-index">{index + 1}</span>
                <span className="mint-spec-workbench__stage-label">{item.label}</span>
                <span className="mint-spec-workbench__stage-summary">{item.summary}</span>
              </button>
            </li>
          )
        })}
      </ol>
      <div
        className="platform-workbench__detail mint-spec-workbench__detail"
        aria-live="polite"
        id={liveId}
      >
        <StageDetail stage={stage} />
      </div>
      <p className="mint-spec-workbench__hint">
        Captured compiler output for this fixture lives on <Link href="/labs/mint">/labs/mint</Link>.
        Compilation and planning are distinct from execution.
      </p>
    </div>
  )
}