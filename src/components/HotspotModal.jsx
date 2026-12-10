import { useEffect, useRef, useState } from 'react'
import {
  ArrowRight,
  ArrowUpRight,
  Bot,
  Check,
  Copy,
  Cpu,
  ExternalLink,
  Layers,
  Linkedin,
  Loader2,
  Lock,
  Mail,
  Phone,
  Play,
  RotateCcw,
  Sparkles,
  Terminal,
  X,
} from 'lucide-react'
import { brandContact } from '../data/studioData'

/* ==================== 1. WHO IS WINDER PARRA ==================== */
function WhoView({ data, hud, onEnterLab, onOpenContact }) {
  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-5 sm:flex-row sm:items-center">
        <div className="relative h-24 w-24 shrink-0 overflow-hidden rounded-2xl border-2 border-[#d4f56a]/60 bg-[#0b0d0a] sm:h-28 sm:w-28">
          <img
            src={brandContact.photoPath}
            alt={brandContact.brandName}
            className="h-full w-full object-cover object-[50%_18%]"
          />
        </div>
        <div>
          <span className="font-mono-data text-[11px] font-semibold tracking-wider text-[#d4f56a] uppercase">
            {data.eyebrow}
          </span>
          <h2 className="mt-1 text-3xl font-extrabold tracking-tight text-[#f3f4ee] sm:text-4xl">
            {data.title}
          </h2>
          <p className="mt-1 text-[13.5px] font-medium text-[#d4f56a]/90">
            {data.subtitle}
          </p>
        </div>
      </div>

      <div className="space-y-3 text-[15px] leading-relaxed text-[#d4d7cd]">
        {data.bio.map((p, idx) => (
          <p key={idx}>{p}</p>
        ))}
      </div>

      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
        {data.pillars.map((pillar) => (
          <div
            key={pillar.title}
            className="rounded-2xl border border-white/10 bg-[#171b15] p-4"
          >
            <div className="flex items-center gap-2">
              <span className="h-2 w-2 rounded-full bg-[#d4f56a]" />
              <h3 className="text-[15px] font-bold text-[#f3f4ee]">{pillar.title}</h3>
            </div>
            <p className="mt-1.5 text-[13px] leading-relaxed text-[#989c91]">
              {pillar.desc}
            </p>
          </div>
        ))}
      </div>

      <div className="flex flex-wrap items-center justify-between gap-3 border-t border-white/10 pt-5">
        <span className="font-mono-data inline-flex items-center gap-2 text-[11.5px] text-[#989c91]">
          <span className="h-2 w-2 rounded-full bg-[#74d124]" />
          {hud.availabilityBadge}
        </span>

        <div className="flex flex-wrap gap-2.5">
          <button
            type="button"
            onClick={onEnterLab}
            className="inline-flex min-h-[42px] cursor-pointer items-center gap-2 rounded-full bg-[#d4f56a] px-5 text-[13px] font-bold text-[#111310] transition-colors hover:bg-[#c6ea52]"
          >
            <span>{data.ctaLabel}</span>
            <ArrowRight className="h-4 w-4" />
          </button>
          <button
            type="button"
            onClick={onOpenContact}
            className="inline-flex min-h-[42px] cursor-pointer items-center gap-2 rounded-full border border-white/15 bg-white/5 px-5 text-[13px] font-semibold text-[#f3f4ee] transition-colors hover:border-[#d4f56a]/60"
          >
            <span>{data.ctaSecondary}</span>
          </button>
        </div>
      </div>
    </div>
  )
}

/* ==================== 2. RED B (COMING SOON STEALTH PROJECT) ==================== */
function RedBView({ data }) {
  const waHref = `https://wa.me/${brandContact.phoneRaw}?text=${encodeURIComponent(data.whatsappText)}`
  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <span className="font-mono-data inline-flex items-center gap-2 text-[11px] font-semibold tracking-wider text-[#d4f56a] uppercase">
          <Lock className="h-3.5 w-3.5" />
          {data.eyebrow}
        </span>
        <span className="font-mono-data rounded-full border border-[#d4f56a]/35 bg-[#d4f56a]/12 px-3 py-1 text-[10.5px] font-bold text-[#d4f56a]">
          {data.badge}
        </span>
      </div>

      <div>
        <h2 className="text-4xl font-extrabold tracking-tight text-[#f3f4ee]">
          {data.title}
        </h2>
        <p className="mt-2 text-[15.5px] font-medium text-[#d4d7cd]">
          {data.subtitle}
        </p>
      </div>

      <div className="rounded-2xl border border-[#d4f56a]/20 bg-[#141812] p-5 text-[14.5px] leading-relaxed text-[#989c91]">
        {data.description}
      </div>

      <div className="flex justify-end border-t border-white/10 pt-4">
        <a
          href={waHref}
          target="_blank"
          rel="noreferrer"
          className="inline-flex min-h-[44px] items-center gap-2 rounded-full bg-[#d4f56a] px-5 text-[13.5px] font-bold text-[#111310] transition-colors hover:bg-[#c6ea52]"
        >
          <span>{data.ctaLabel}</span>
          <ArrowUpRight className="h-4 w-4" />
        </a>
      </div>
    </div>
  )
}

/* ==================== 3. PIÑA AGENCIA CREATIVA ==================== */
function PinaAgencyView({ data, onOpenContact }) {
  return (
    <div className="space-y-6">
      <div>
        <span className="font-mono-data text-[11px] font-semibold tracking-wider text-[#d4f56a] uppercase">
          {data.eyebrow}
        </span>
        <h2 className="mt-1.5 text-2xl font-extrabold tracking-tight text-[#f3f4ee] sm:text-3xl">
          {data.title}
        </h2>
        <p className="mt-2 text-[14.5px] leading-relaxed text-[#989c91]">
          {data.subtitle}
        </p>
      </div>

      <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
        {data.pillars.map((p) => (
          <div
            key={p.title}
            className="rounded-2xl border border-white/10 bg-[#161a14] p-4"
          >
            <div className="flex items-center gap-2">
              <span className="h-2 w-2 rounded-full bg-[#d4f56a]" />
              <h3 className="text-[14.5px] font-bold text-[#f3f4ee]">{p.title}</h3>
            </div>
            <p className="mt-2 text-[13px] leading-relaxed text-[#989c91]">
              {p.desc}
            </p>
          </div>
        ))}
      </div>

      <div className="flex flex-wrap justify-end gap-3 border-t border-white/10 pt-4">
        <a
          href={brandContact.pinaWeb}
          target="_blank"
          rel="noreferrer"
          className="inline-flex min-h-[42px] items-center gap-2 rounded-full border border-[#d4f56a]/45 bg-[#d4f56a]/10 px-5 text-[13px] font-bold text-[#d4f56a] transition-colors hover:bg-[#d4f56a] hover:text-[#111310]"
        >
          <span>{data.visitWebLabel}</span>
          <ExternalLink className="h-3.5 w-3.5" />
        </a>
        <button
          type="button"
          onClick={onOpenContact}
          className="inline-flex min-h-[42px] cursor-pointer items-center gap-2 rounded-full bg-[#d4f56a] px-5 text-[13px] font-bold text-[#111310] transition-colors hover:bg-[#c6ea52]"
        >
          <span>{data.ctaLabel}</span>
          <ArrowUpRight className="h-4 w-4" />
        </button>
      </div>
    </div>
  )
}

/* ==================== 4. LIVE INTERACTIVE AI AGENT SIMULATOR ==================== */
function AgentSimView({ data, onOpenContact }) {
  const [scenarioIdx, setScenarioIdx] = useState(0)
  const [status, setStatus] = useState('idle')
  const [visibleSteps, setVisibleSteps] = useState(0)
  const timersRef = useRef([])

  const scenario = data.scenarios[scenarioIdx]

  const clearTimers = () => {
    timersRef.current.forEach((t) => clearTimeout(t))
    timersRef.current = []
  }

  useEffect(() => () => clearTimers(), [])

  const selectScenario = (idx) => {
    clearTimers()
    setScenarioIdx(idx)
    setStatus('idle')
    setVisibleSteps(0)
  }

  const runSimulation = () => {
    clearTimers()
    setStatus('running')
    setVisibleSteps(1)

    scenario.steps.forEach((_, idx) => {
      if (idx === 0) return
      const t = setTimeout(() => {
        setVisibleSteps(idx + 1)
      }, idx * 520)
      timersRef.current.push(t)
    })

    const finishTimer = setTimeout(() => {
      setStatus('done')
    }, scenario.steps.length * 520 + 250)
    timersRef.current.push(finishTimer)
  }

  return (
    <div className="space-y-5">
      <div>
        <span className="font-mono-data inline-flex items-center gap-1.5 text-[11px] font-semibold tracking-wider text-[#d4f56a] uppercase">
          <Sparkles className="h-3.5 w-3.5" />
          {data.eyebrow}
        </span>
        <h2 className="mt-1.5 text-2xl font-extrabold tracking-tight text-[#f3f4ee] sm:text-3xl">
          {data.title}
        </h2>
        <p className="mt-2 text-[14.5px] leading-relaxed text-[#989c91]">
          {data.subtitle}
        </p>
      </div>

      <div>
        <div className="font-mono-data mb-2 text-[11px] uppercase tracking-wider text-[#989c91]">
          {data.selectLabel}
        </div>
        <div className="grid grid-cols-1 gap-2 sm:grid-cols-3">
          {data.scenarios.map((s, idx) => {
            const active = idx === scenarioIdx
            return (
              <button
                key={s.id}
                type="button"
                onClick={() => selectScenario(idx)}
                className={`cursor-pointer rounded-2xl border p-3 text-left transition-all ${
                  active
                    ? 'border-[#d4f56a] bg-[#d4f56a]/12'
                    : 'border-white/10 bg-[#171b15] hover:border-white/25'
                }`}
              >
                <div className="font-mono-data text-[10px] font-semibold text-[#d4f56a]">
                  {s.badge}
                </div>
                <div className="mt-1 text-[13.5px] font-bold text-[#f3f4ee]">
                  {s.name}
                </div>
              </button>
            )
          })}
        </div>
      </div>

      <div className="rounded-2xl border border-[#d4f56a]/25 bg-[#0b0d0a] p-4 sm:p-5">
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/10 pb-3.5">
          <div className="flex items-center gap-2 text-[12.5px] text-[#d4d7cd]">
            <Terminal className="h-4 w-4 text-[#d4f56a]" />
            <span className="font-mono-data text-[12px] text-[#f3f4ee]">
              {scenario.prompt}
            </span>
          </div>

          <button
            type="button"
            onClick={runSimulation}
            disabled={status === 'running'}
            className="inline-flex min-h-[38px] shrink-0 cursor-pointer items-center gap-2 rounded-full bg-[#d4f56a] px-4 text-[12.5px] font-bold text-[#111310] transition-all hover:bg-[#c6ea52] disabled:opacity-70"
          >
            {status === 'running' ? (
              <>
                <Loader2 className="h-3.5 w-3.5 animate-spin" />
                {data.runningButton}
              </>
            ) : status === 'done' ? (
              <>
                <RotateCcw className="h-3.5 w-3.5" />
                {data.rerunButton}
              </>
            ) : (
              <>
                <Play className="h-3.5 w-3.5 fill-current" />
                {data.runButton}
              </>
            )}
          </button>
        </div>

        <div className="mt-4 space-y-2.5">
          {status === 'idle' && (
            <div className="flex items-center gap-3 rounded-xl border border-dashed border-white/12 bg-white/[0.02] px-4 py-5 text-[13px] text-[#989c91]">
              <Bot className="h-5 w-5 shrink-0 text-[#d4f56a]" />
              <span>{data.idleHint}</span>
            </div>
          )}

          {scenario.steps.slice(0, visibleSteps).map((step, i) => {
            const isCurrent = status === 'running' && i === visibleSteps - 1
            return (
              <div
                key={step.stage}
                className="modal-enter flex items-start justify-between gap-3 rounded-xl border border-white/8 bg-[#131711] px-3.5 py-2.5"
              >
                <div className="flex items-start gap-2.5">
                  <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[#d4f56a]/18 text-[#d4f56a]">
                    {isCurrent ? (
                      <Loader2 className="h-3 w-3 animate-spin" />
                    ) : (
                      <Check className="h-3 w-3 stroke-[3]" />
                    )}
                  </span>
                  <div>
                    <span className="font-mono-data mr-2 rounded bg-[#d4f56a]/15 px-1.5 py-0.5 text-[10px] font-bold text-[#d4f56a]">
                      {step.stage}
                    </span>
                    <span className="text-[13px] text-[#d4d7cd]">{step.detail}</span>
                  </div>
                </div>
                <span className="font-mono-data shrink-0 text-[11px] text-[#6c7065]">
                  {step.ms}
                </span>
              </div>
            )
          })}

          {status === 'done' && (
            <div className="modal-enter mt-3 rounded-xl border border-[#d4f56a]/45 bg-[#d4f56a]/12 p-3.5 text-[13.5px] font-medium text-[#f3f4ee]">
              <span className="font-mono-data mr-2 text-[11px] font-bold text-[#d4f56a] uppercase">
                OUTPUT ✓
              </span>
              {scenario.result}
            </div>
          )}
        </div>
      </div>

      <div className="flex justify-end border-t border-white/10 pt-4">
        <button
          type="button"
          onClick={onOpenContact}
          className="inline-flex min-h-[42px] cursor-pointer items-center gap-2 rounded-full bg-[#d4f56a] px-5 text-[13px] font-bold text-[#111310] transition-colors hover:bg-[#c6ea52]"
        >
          <span>{data.ctaLabel}</span>
          <ArrowUpRight className="h-4 w-4" />
        </button>
      </div>
    </div>
  )
}

/* ==================== 5. INTERACTIVE WORKFLOWS (GHL + n8n) ==================== */
function WorkflowsView({ data, onOpenContact }) {
  const [selectedId, setSelectedId] = useState(data.nodes[3].id)
  const activeNode = data.nodes.find((n) => n.id === selectedId) || data.nodes[0]

  return (
    <div className="space-y-6">
      <div>
        <span className="font-mono-data text-[11px] font-semibold tracking-wider text-[#d4f56a] uppercase">
          {data.eyebrow}
        </span>
        <h2 className="mt-1.5 text-2xl font-extrabold tracking-tight text-[#f3f4ee] sm:text-3xl">
          {data.title}
        </h2>
        <p className="mt-2 text-[14.5px] leading-relaxed text-[#989c91]">
          {data.subtitle}
        </p>
      </div>

      <div className="grid grid-cols-2 gap-2 sm:grid-cols-5">
        {data.nodes.map((node) => {
          const active = node.id === activeNode.id
          return (
            <button
              key={node.id}
              type="button"
              onClick={() => setSelectedId(node.id)}
              className={`cursor-pointer rounded-2xl border p-3 text-left transition-all ${
                active
                  ? 'border-[#d4f56a] bg-[#d4f56a] text-[#111310] shadow-[0_0_24px_rgba(212,245,106,0.3)]'
                  : 'border-white/10 bg-[#171b15] text-[#f3f4ee] hover:border-[#d4f56a]/45'
              }`}
            >
              <div
                className={`font-mono-data text-[10.5px] font-bold ${
                  active ? 'text-[#111310]/70' : 'text-[#d4f56a]'
                }`}
              >
                {node.step}
              </div>
              <div className="mt-1 text-[13px] font-bold leading-snug">
                {node.name}
              </div>
            </button>
          )
        })}
      </div>

      <div className="rounded-2xl border border-[#d4f56a]/30 bg-[#141812] p-5">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2.5">
            <span className="font-mono-data flex h-7 w-7 items-center justify-center rounded-full bg-[#d4f56a] text-[11px] font-bold text-[#111310]">
              {activeNode.step}
            </span>
            <h3 className="text-[18px] font-bold text-[#f3f4ee]">{activeNode.name}</h3>
          </div>
          <span className="font-mono-data rounded-full border border-[#d4f56a]/25 bg-[#d4f56a]/10 px-3 py-1 text-[11px] text-[#d4f56a]">
            {activeNode.tools}
          </span>
        </div>
        <p className="mt-3 text-[14.5px] leading-relaxed text-[#d4d7cd]">
          {activeNode.desc}
        </p>
      </div>

      <div className="flex justify-end border-t border-white/10 pt-4">
        <button
          type="button"
          onClick={onOpenContact}
          className="inline-flex min-h-[42px] cursor-pointer items-center gap-2 rounded-full bg-[#d4f56a] px-5 text-[13px] font-bold text-[#111310] transition-colors hover:bg-[#c6ea52]"
        >
          <span>{data.ctaLabel}</span>
          <ArrowUpRight className="h-4 w-4" />
        </button>
      </div>
    </div>
  )
}

/* ==================== 6. INTERACTIVE PROJECT ARCHITECT ==================== */
function ArchitectView({ data }) {
  const [selectedIdx, setSelectedIdx] = useState(0)
  const option = data.options[selectedIdx]
  const waHref = `https://wa.me/${brandContact.phoneRaw}?text=${encodeURIComponent(option.whatsappText)}`

  return (
    <div className="space-y-6">
      <div>
        <span className="font-mono-data text-[11px] font-semibold tracking-wider text-[#d4f56a] uppercase">
          {data.eyebrow}
        </span>
        <h2 className="mt-1.5 text-2xl font-extrabold tracking-tight text-[#f3f4ee] sm:text-3xl">
          {data.title}
        </h2>
        <p className="mt-2 text-[14.5px] leading-relaxed text-[#989c91]">
          {data.subtitle}
        </p>
      </div>

      <div className="flex flex-wrap gap-2">
        {data.options.map((opt, idx) => {
          const active = idx === selectedIdx
          return (
            <button
              key={opt.id}
              type="button"
              onClick={() => setSelectedIdx(idx)}
              className={`min-h-[40px] cursor-pointer rounded-full px-4 text-[13px] font-semibold transition-all ${
                active
                  ? 'bg-[#d4f56a] text-[#111310]'
                  : 'border border-white/14 bg-[#171b15] text-[#d4d7cd] hover:border-[#d4f56a]/45'
              }`}
            >
              {opt.label}
            </button>
          )
        })}
      </div>

      <div className="rounded-2xl border border-[#d4f56a]/25 bg-[#131711] p-5">
        <div className="flex items-start gap-3">
          <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#d4f56a]/15 text-[#d4f56a]">
            <Cpu className="h-5 w-5" />
          </span>
          <div>
            <h3 className="text-[17px] font-bold text-[#f3f4ee]">{option.headline}</h3>
          </div>
        </div>

        <div className="mt-5">
          <div className="font-mono-data text-[10.5px] uppercase tracking-wider text-[#989c91]">
            {data.stackLabel}
          </div>
          <div className="mt-2 flex flex-wrap gap-2">
            {option.stack.map((tech) => (
              <span
                key={tech}
                className="font-mono-data rounded-full border border-white/12 bg-[#0b0d0a] px-3 py-1 text-[11.5px] text-[#d4f56a]"
              >
                {tech}
              </span>
            ))}
          </div>
        </div>

        <div className="mt-5">
          <div className="font-mono-data text-[10.5px] uppercase tracking-wider text-[#989c91]">
            {data.deliverablesLabel}
          </div>
          <ul className="mt-2.5 space-y-2">
            {option.deliverables.map((item) => (
              <li key={item} className="flex items-start gap-2.5 text-[13.5px] text-[#d4d7cd]">
                <span className="mt-0.5 flex h-4 w-4 shrink-0 items-center justify-center rounded-full bg-[#d4f56a] text-[#111310]">
                  <Check className="h-2.5 w-2.5 stroke-[3]" />
                </span>
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div className="flex justify-end border-t border-white/10 pt-4">
        <a
          href={waHref}
          target="_blank"
          rel="noreferrer"
          className="inline-flex min-h-[44px] items-center gap-2 rounded-full bg-[#d4f56a] px-5 text-[13.5px] font-bold text-[#111310] transition-colors hover:bg-[#c6ea52]"
        >
          <span>{data.ctaPrefix}</span>
          <ArrowUpRight className="h-4 w-4" />
        </a>
      </div>
    </div>
  )
}

/* ==================== 7. BUILD STUDIO SHOWCASES ==================== */
function ShowcaseView({ data, onOpenContact }) {
  return (
    <div className="space-y-5">
      <div className="flex flex-wrap items-start justify-between gap-2">
        <div>
          <span className="font-mono-data text-[11px] font-semibold tracking-wider text-[#d4f56a] uppercase">
            {data.eyebrow}
          </span>
          <h2 className="mt-1.5 text-2xl font-extrabold tracking-tight text-[#f3f4ee] sm:text-3xl">
            {data.title}
          </h2>
        </div>
        <span className="font-mono-data rounded-full border border-[#d4f56a]/30 bg-[#d4f56a]/10 px-3 py-1 text-[10.5px] font-semibold text-[#d4f56a]">
          {data.badge}
        </span>
      </div>

      <p className="text-[14.5px] leading-relaxed text-[#989c91]">{data.subtitle}</p>

      <div className="space-y-3">
        {data.cases.map((item) => (
          <div
            key={item.title}
            className="rounded-2xl border border-white/10 bg-[#161a14] p-4 transition-colors hover:border-[#d4f56a]/40"
          >
            <div className="font-mono-data text-[11px] text-[#d4f56a]">{item.type}</div>
            <h3 className="mt-1 text-[17px] font-bold text-[#f3f4ee]">{item.title}</h3>
            <p className="mt-1.5 text-[13.5px] leading-relaxed text-[#b5b9ae]">
              {item.desc}
            </p>
            <div className="mt-3 flex flex-wrap gap-1.5">
              {item.stack.map((tech) => (
                <span
                  key={tech}
                  className="font-mono-data rounded-full border border-white/10 bg-[#0c0e0b] px-2.5 py-0.5 text-[11px] text-[#d4d7cd]"
                >
                  {tech}
                </span>
              ))}
            </div>
          </div>
        ))}
      </div>

      <div className="flex justify-end border-t border-white/10 pt-4">
        <button
          type="button"
          onClick={onOpenContact}
          className="inline-flex min-h-[42px] cursor-pointer items-center gap-2 rounded-full bg-[#d4f56a] px-5 text-[13px] font-bold text-[#111310] transition-colors hover:bg-[#c6ea52]"
        >
          <span>{data.ctaLabel}</span>
          <ArrowUpRight className="h-4 w-4" />
        </button>
      </div>
    </div>
  )
}

/* ==================== 8. WAR ROOM: AUTHORITY & BRANDS ==================== */
function AuthorityView({ data }) {
  return (
    <div className="space-y-6">
      <div>
        <span className="font-mono-data text-[11px] font-semibold tracking-wider text-[#d4f56a] uppercase">
          {data.eyebrow}
        </span>
        <h2 className="mt-1.5 text-2xl font-extrabold tracking-tight text-[#f3f4ee] sm:text-3xl">
          {data.title}
        </h2>
        <p className="mt-2 text-[14.5px] leading-relaxed text-[#989c91]">{data.subtitle}</p>
      </div>

      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
        {data.highlights.map((h) => (
          <div
            key={h.company}
            className="rounded-2xl border border-white/10 bg-[#161a14] p-4"
          >
            <div className="flex items-center justify-between gap-2">
              <span className="font-mono-data rounded-full bg-[#d4f56a]/12 px-2.5 py-0.5 text-[10.5px] font-semibold text-[#d4f56a]">
                {h.tag}
              </span>
              <span className="font-mono-data text-[11px] text-[#6c7065]">{h.year}</span>
            </div>
            <h3 className="mt-2.5 text-[16px] font-bold text-[#f3f4ee]">{h.company}</h3>
            <p className="mt-1 text-[13px] leading-relaxed text-[#989c91]">{h.desc}</p>
          </div>
        ))}
      </div>

      <div className="rounded-2xl border border-white/10 bg-[#11140f] p-4">
        <div className="font-mono-data flex items-center gap-2 text-[11px] font-semibold tracking-wider text-[#d4f56a] uppercase">
          <Layers className="h-3.5 w-3.5" />
          {data.stackTitle}
        </div>
        <div className="mt-3 grid grid-cols-1 gap-3 sm:grid-cols-3">
          {data.stackGroups.map((g) => (
            <div key={g.name}>
              <div className="text-[12.5px] font-bold text-[#f3f4ee]">{g.name}</div>
              <div className="mt-1.5 flex flex-wrap gap-1.5">
                {g.items.map((tool) => (
                  <span
                    key={tool}
                    className="font-mono-data rounded-full border border-white/10 bg-[#0a0c09] px-2.5 py-0.5 text-[11px] text-[#d4d7cd]"
                  >
                    {tool}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}

/* ==================== 9. WAR ROOM: IMPACT METRICS ==================== */
function MetricsView({ data, onOpenContact }) {
  return (
    <div className="space-y-6">
      <div>
        <span className="font-mono-data text-[11px] font-semibold tracking-wider text-[#d4f56a] uppercase">
          {data.eyebrow}
        </span>
        <h2 className="mt-1.5 text-2xl font-extrabold tracking-tight text-[#f3f4ee] sm:text-3xl">
          {data.title}
        </h2>
        <p className="mt-2 text-[14.5px] leading-relaxed text-[#989c91]">{data.subtitle}</p>
      </div>

      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
        {data.kpis.map((kpi) => (
          <div
            key={kpi.value}
            className="rounded-2xl border border-[#d4f56a]/20 bg-[#141812] p-5"
          >
            <div className="font-mono-data text-4xl font-extrabold tracking-tight text-[#d4f56a]">
              {kpi.value}
            </div>
            <p className="mt-2 text-[13.5px] leading-relaxed text-[#d4d7cd]">{kpi.label}</p>
          </div>
        ))}
      </div>

      <div className="flex justify-end border-t border-white/10 pt-4">
        <button
          type="button"
          onClick={onOpenContact}
          className="inline-flex min-h-[42px] cursor-pointer items-center gap-2 rounded-full bg-[#d4f56a] px-5 text-[13px] font-bold text-[#111310] transition-colors hover:bg-[#c6ea52]"
        >
          <span>{data.ctaLabel}</span>
          <ArrowUpRight className="h-4 w-4" />
        </button>
      </div>
    </div>
  )
}

/* ==================== 10. DIRECT CONTACT CONSOLE ==================== */
function ContactConsoleView({ data, hud, onCopy, copiedKey }) {
  const [topicIdx, setTopicIdx] = useState(0)
  const topic = data.topics[topicIdx]
  const waHref = `https://wa.me/${brandContact.phoneRaw}?text=${encodeURIComponent(topic.msg)}`

  return (
    <div className="space-y-6">
      <div>
        <span className="font-mono-data text-[11px] font-semibold tracking-wider text-[#d4f56a] uppercase">
          {data.eyebrow}
        </span>
        <h2 className="mt-1.5 text-2xl font-extrabold tracking-tight text-[#f3f4ee] sm:text-3xl">
          {data.title}
        </h2>
        <p className="mt-2 text-[14.5px] leading-relaxed text-[#989c91]">{data.subtitle}</p>
      </div>

      <div>
        <div className="font-mono-data mb-2 text-[11px] uppercase tracking-wider text-[#989c91]">
          {data.topicsLabel}
        </div>
        <div className="flex flex-wrap gap-2">
          {data.topics.map((t, idx) => {
            const active = idx === topicIdx
            return (
              <button
                key={t.id}
                type="button"
                onClick={() => setTopicIdx(idx)}
                className={`min-h-[38px] cursor-pointer rounded-full px-3.5 text-[12.5px] font-semibold transition-all ${
                  active
                    ? 'bg-[#d4f56a] text-[#111310]'
                    : 'border border-white/14 bg-[#171b15] text-[#d4d7cd] hover:border-[#d4f56a]/45'
                }`}
              >
                {t.label}
              </button>
            )
          })}
        </div>
      </div>

      <div className="flex flex-wrap gap-3">
        <a
          href={waHref}
          target="_blank"
          rel="noreferrer"
          className="inline-flex min-h-[46px] flex-1 items-center justify-center gap-2 rounded-full bg-[#d4f56a] px-6 text-[14px] font-bold text-[#111310] transition-colors hover:bg-[#c6ea52]"
        >
          <span>{data.whatsappBtn}</span>
          <ArrowUpRight className="h-4 w-4" />
        </a>

        <a
          href={brandContact.linkedin}
          target="_blank"
          rel="noreferrer"
          className="inline-flex min-h-[46px] items-center justify-center gap-2 rounded-full border border-white/15 bg-white/5 px-5 text-[13.5px] font-semibold text-[#f3f4ee] transition-colors hover:border-[#d4f56a]/60 hover:text-[#d4f56a]"
        >
          <Linkedin className="h-4 w-4" />
          <span>{data.linkedinBtn}</span>
        </a>
      </div>

      <div className="border-t border-white/10 pt-5">
        <div className="font-mono-data mb-2.5 text-[11px] uppercase tracking-wider text-[#989c91]">
          {data.directLabel}
        </div>
        <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2">
          <button
            type="button"
            onClick={() => onCopy(brandContact.email, 'email')}
            className="flex cursor-pointer items-center justify-between gap-2 rounded-2xl border border-white/12 bg-[#141812] px-4 py-3 text-left transition-colors hover:border-[#d4f56a]/50"
          >
            <span className="flex min-w-0 items-center gap-2.5">
              <Mail className="h-4 w-4 shrink-0 text-[#d4f56a]" />
              <span className="truncate text-[13.5px] font-medium text-[#f3f4ee]">
                {brandContact.email}
              </span>
            </span>
            <span className="font-mono-data inline-flex shrink-0 items-center gap-1 text-[11px] font-semibold text-[#d4f56a]">
              {copiedKey === 'email' ? (
                <>
                  <Check className="h-3.5 w-3.5" />
                  {hud.copied}
                </>
              ) : (
                <>
                  <Copy className="h-3.5 w-3.5" />
                  {hud.copy}
                </>
              )}
            </span>
          </button>

          <button
            type="button"
            onClick={() => onCopy(brandContact.phone, 'phone')}
            className="flex cursor-pointer items-center justify-between gap-2 rounded-2xl border border-white/12 bg-[#141812] px-4 py-3 text-left transition-colors hover:border-[#d4f56a]/50"
          >
            <span className="flex min-w-0 items-center gap-2.5">
              <Phone className="h-4 w-4 shrink-0 text-[#d4f56a]" />
              <span className="truncate text-[13.5px] font-medium text-[#f3f4ee]">
                {brandContact.phone}
              </span>
            </span>
            <span className="font-mono-data inline-flex shrink-0 items-center gap-1 text-[11px] font-semibold text-[#d4f56a]">
              {copiedKey === 'phone' ? (
                <>
                  <Check className="h-3.5 w-3.5" />
                  {hud.copied}
                </>
              ) : (
                <>
                  <Copy className="h-3.5 w-3.5" />
                  {hud.copy}
                </>
              )}
            </span>
          </button>
        </div>
      </div>
    </div>
  )
}

/* ==================== MAIN MODAL CONTROLLER ==================== */
export default function HotspotModal({
  modalType,
  modals,
  hud,
  onClose,
  onNavigateRoom,
  onSwitchModal,
  onCopy,
  copiedKey,
}) {
  if (!modalType) return null

  const renderContent = () => {
    switch (modalType) {
      case 'who':
        return (
          <WhoView
            data={modals.who}
            hud={hud}
            onEnterLab={() => {
              onClose()
              onNavigateRoom('ailab')
            }}
            onOpenContact={() => onSwitchModal('contact')}
          />
        )
      case 'redb':
        return <RedBView data={modals.redb} />
      case 'pina-agency':
        return (
          <PinaAgencyView
            data={modals.pinaAgency}
            onOpenContact={() => onSwitchModal('contact')}
          />
        )
      case 'agent-sim':
        return (
          <AgentSimView
            data={modals.agentSim}
            onOpenContact={() => onSwitchModal('contact')}
          />
        )
      case 'workflows':
        return (
          <WorkflowsView
            data={modals.workflows}
            onOpenContact={() => onSwitchModal('contact')}
          />
        )
      case 'architect':
        return <ArchitectView data={modals.architect} />
      case 'showcase-web':
      case 'showcase-apps':
      case 'showcase-software':
        return (
          <ShowcaseView
            data={modals.showcases[modalType]}
            onOpenContact={() => onSwitchModal('contact')}
          />
        )
      case 'authority':
        return <AuthorityView data={modals.authority} />
      case 'metrics':
        return (
          <MetricsView
            data={modals.metrics}
            onOpenContact={() => onSwitchModal('contact')}
          />
        )
      case 'contact':
        return (
          <ContactConsoleView
            data={modals.contact}
            hud={hud}
            onCopy={onCopy}
            copiedKey={copiedKey}
          />
        )
      default:
        return null
    }
  }

  return (
    <div
      role="dialog"
      aria-modal="true"
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/78 p-3 backdrop-blur-md sm:p-6"
      onClick={onClose}
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="modal-enter studio-scroll relative max-h-[88dvh] w-full max-w-3xl overflow-y-auto rounded-[28px] border border-[#d4f56a]/30 bg-[#10130e]/96 p-5 shadow-[0_32px_90px_rgba(0,0,0,0.85)] sm:p-8"
      >
        <button
          type="button"
          onClick={onClose}
          aria-label={hud.close}
          className="sticky top-0 z-20 float-right flex h-10 w-10 cursor-pointer items-center justify-center rounded-full border border-white/15 bg-[#181c16] text-[#f3f4ee] transition-colors hover:border-[#d4f56a] hover:bg-[#d4f56a] hover:text-[#111310]"
        >
          <X className="h-4 w-4" />
        </button>

        <div className="pr-2">{renderContent()}</div>
      </div>
    </div>
  )
}
