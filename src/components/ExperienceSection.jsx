import { useState } from 'react'
import { ArrowUpRight, X, Check, Briefcase } from 'lucide-react'
import { experiences } from '../data/profileData'

const filterChips = [
  { id: 'all', label: 'Todas (7)' },
  { id: 'agencia', label: 'Agencia & Escala' },
  { id: 'cero-a-uno', label: 'Construcción 0 → 1' },
  { id: 'direccion', label: 'Dirección Digital' },
]

export default function ExperienceSection() {
  const [filter, setFilter] = useState('all')
  const [activeExp, setActiveExp] = useState(null)

  const list =
    filter === 'all'
      ? experiences
      : experiences.filter((e) => e.category.includes(filter))

  return (
    <section
      id="trayectoria"
      className="mx-auto max-w-[1140px] px-5 py-20 sm:px-8 sm:py-24"
    >
      <div className="mb-10 flex flex-col justify-between gap-6 md:flex-row md:items-end">
        <h2 className="max-w-[18ch] text-[clamp(28px,3.2vw,44px)] font-bold leading-[1.04] tracking-[-0.034em] text-[#f3f4ee]">
          Siete organizaciones.{' '}
          <span className="heading-grey">Diez años de crecimiento.</span>
        </h2>

        {/* Filter Chips */}
        <div className="flex flex-wrap gap-2">
          {filterChips.map((chip) => {
            const active = filter === chip.id
            return (
              <button
                key={chip.id}
                type="button"
                onClick={() => setFilter(chip.id)}
                className={`min-h-[40px] cursor-pointer rounded-full px-4 text-[13px] font-semibold transition-colors ${
                  active
                    ? 'bg-[#d4f56a] text-[#151613]'
                    : 'border border-white/14 bg-[#171a15] text-[#d4d7cd] hover:border-[#d4f56a]/40 hover:text-white'
                }`}
              >
                {chip.label}
              </button>
            )
          })}
        </div>
      </div>

      {/* Signature Asymmetric 7/5 then 5/7 Grid */}
      <div className="grid grid-cols-1 gap-5 md:grid-cols-12">
        {list.map((exp, idx) => {
          const isWide = idx % 4 === 0 || idx % 4 === 3
          const spanClass = isWide ? 'md:col-span-7' : 'md:col-span-5'

          return (
            <button
              key={exp.id}
              type="button"
              onClick={() => setActiveExp(exp)}
              className={`group flex cursor-pointer flex-col justify-between rounded-[24px] border border-white/10 bg-[#171a15] p-6 text-left transition-all hover:border-[#d4f56a]/45 hover:bg-[#1c2019] sm:p-7 ${spanClass}`}
            >
              <div>
                <div className="flex items-center justify-between gap-3">
                  <span className="font-mono-data inline-flex items-center gap-2 rounded-full border border-[#d4f56a]/25 bg-[#d4f56a]/10 px-3 py-1 text-[12px] text-[#d4f56a]">
                    {exp.impactTag}
                  </span>
                  <span className="font-mono-data text-[12.5px] text-[#989c91]">
                    {exp.yearShort}
                  </span>
                </div>

                <h3 className="mt-5 text-[23px] font-bold tracking-[-0.02em] text-[#f3f4ee] sm:text-[26px]">
                  {exp.company}
                </h3>
                <p className="mt-1 text-[14.5px] font-medium text-[#d4f56a]/90">
                  {exp.role}
                </p>
                <p className="mt-3 text-[14.5px] leading-[1.55] text-[#989c91]">
                  {exp.summary}
                </p>
              </div>

              <div className="mt-7 flex items-center justify-between border-t border-white/10 pt-4">
                <span className="font-mono-data text-[12px] text-[#6c7065]">
                  {exp.period}
                </span>
                <span className="flex h-10 w-10 items-center justify-center rounded-full border border-white/12 bg-[#10120f] text-[#f3f4ee] transition-all group-hover:rotate-45 group-hover:border-[#d4f56a] group-hover:bg-[#d4f56a] group-hover:text-[#151613]">
                  <ArrowUpRight className="h-4 w-4" />
                </span>
              </div>
            </button>
          )
        })}
      </div>

      {/* Case Detail Modal */}
      {activeExp && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="exp-modal-title"
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4 backdrop-blur-sm"
          onClick={() => setActiveExp(null)}
        >
          <div
            className="max-h-[88dvh] w-full max-w-2xl overflow-y-auto rounded-[28px] border border-[#d4f56a]/30 bg-[#141712] p-6 shadow-2xl sm:p-8"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-4 border-b border-white/10 pb-5">
              <div>
                <span className="font-mono-data inline-block rounded-full bg-[#d4f56a]/15 px-3 py-1 text-[12px] text-[#d4f56a]">
                  {activeExp.impactTag}
                </span>
                <h3
                  id="exp-modal-title"
                  className="mt-3 text-2xl font-extrabold tracking-tight text-[#f3f4ee] sm:text-3xl"
                >
                  {activeExp.company}
                </h3>
                <p className="mt-1 flex items-center gap-2 text-sm font-semibold text-[#d4f56a]">
                  <Briefcase className="h-4 w-4" />
                  {activeExp.role}
                </p>
                <p className="font-mono-data mt-1 text-xs text-[#989c91]">
                  {activeExp.period}
                </p>
              </div>
              <button
                type="button"
                onClick={() => setActiveExp(null)}
                aria-label="Cerrar detalle"
                className="flex h-10 w-10 shrink-0 cursor-pointer items-center justify-center rounded-full border border-white/15 bg-[#1d211a] text-[#f3f4ee] hover:bg-[#d4f56a] hover:text-[#151613]"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <p className="mt-5 text-[15px] leading-relaxed text-[#d4d7cd]">
              {activeExp.summary}
            </p>

            <h4 className="font-mono-data mt-6 text-[12px] uppercase tracking-wider text-[#989c91]">
              Responsabilidades y logros
            </h4>
            <ul className="mt-3 space-y-3">
              {activeExp.bullets.map((b) => (
                <li key={b} className="flex items-start gap-3 text-[14.5px] leading-relaxed text-[#d4d7cd]">
                  <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[#d4f56a] text-[#151613]">
                    <Check className="h-3 w-3 stroke-[3]" />
                  </span>
                  <span>{b}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      )}
    </section>
  )
}
