import { useEffect, useRef, useState } from 'react'
import { ArrowUpRight, Compass, Layers, Cpu, ShoppingBag } from 'lucide-react'
import { specialties, statsBand, profile } from '../data/profileData'

const iconMap = {
  growth: Compass,
  pm: Layers,
  ai: Cpu,
  ecom: ShoppingBag,
}

function CountUp({ target, suffix }) {
  const [val, setVal] = useState(target)
  const ref = useRef(null)
  const hasRun = useRef(false)

  useEffect(() => {
    const el = ref.current
    if (!el || hasRun.current) return

    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (reduced) {
      setVal(target)
      hasRun.current = true
      return
    }

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting && !hasRun.current) {
          hasRun.current = true
          const duration = 900
          const start = performance.now()
          const step = (now) => {
            const p = Math.min((now - start) / duration, 1)
            const eased = 1 - Math.pow(1 - p, 3)
            setVal(Math.round(target * eased))
            if (p < 1) requestAnimationFrame(step)
          }
          requestAnimationFrame(step)
        }
      },
      { threshold: 0.35 },
    )

    observer.observe(el)
    return () => observer.disconnect()
  }, [target])

  const formatted = val >= 1000 ? val.toLocaleString('es-CO') : String(val)

  return (
    <span ref={ref} className="tabular-nums">
      {formatted}
      <span className="text-[#d4f56a]">{suffix}</span>
    </span>
  )
}

export default function ExecutivePillars() {
  return (
    <>
      {/* 4-ROW STICKY-INTRO SPECIALTIES INDEX */}
      <section
        id="especialidades"
        className="mx-auto max-w-[1140px] px-5 py-20 sm:px-8 sm:py-28"
      >
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-[0.88fr_1.12fr] lg:gap-14">
          {/* Sticky left intro */}
          <div className="lg:sticky lg:top-28 lg:self-start">
            <h2 className="text-[clamp(28px,3.1vw,44px)] font-bold leading-[1.04] tracking-[-0.034em] text-[#f3f4ee]">
              Cuatro frentes de impacto.{' '}
              <span className="heading-grey">
                Cada uno enfocado en negocio real.
              </span>
            </h2>

            <p className="mt-5 max-w-[38ch] text-[16px] leading-[1.6] text-[#989c91]">
              Combino dirección estratégica, gestión de proyectos y automatización con IA para
              construir áreas de marketing que escalan sin fricción.
            </p>

            <div className="mt-7">
              <a href="#trayectoria" className="pill-btn pill-ghost">
                <span>Ver trayectoria</span>
                <span className="pill-disc">
                  <ArrowUpRight className="h-4 w-4" />
                </span>
              </a>
            </div>
          </div>

          {/* 4 interactive rows */}
          <div className="divide-y divide-white/10 border-y border-white/10">
            {specialties.map((item) => {
              const Icon = iconMap[item.id] || Compass
              return (
                <a
                  key={item.id}
                  href="#contacto"
                  className="group flex items-start justify-between gap-5 rounded-[20px] px-4 py-6 transition-colors hover:bg-[#171a15] sm:px-5"
                >
                  <div className="flex items-start gap-4">
                    <span className="mt-0.5 flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-[#d4f56a]/12 text-[#d4f56a] transition-colors group-hover:bg-[#d4f56a] group-hover:text-[#151613]">
                      <Icon className="h-5 w-5" />
                    </span>
                    <div>
                      <h3 className="text-[20px] font-bold tracking-[-0.02em] text-[#f3f4ee]">
                        {item.title}
                      </h3>
                      <p className="mt-1.5 text-[14.5px] leading-[1.55] text-[#989c91]">
                        {item.summary}
                      </p>
                      <div className="font-mono-data mt-3 text-[12px] text-[#6c7065] group-hover:text-[#d4f56a]/90">
                        {item.meta}
                      </div>
                    </div>
                  </div>

                  <span className="mt-1 flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-white/12 bg-[#171a15] text-[#f3f4ee] transition-all group-hover:rotate-45 group-hover:border-[#d4f56a] group-hover:bg-[#d4f56a] group-hover:text-[#151613]">
                    <ArrowUpRight className="h-4 w-4" />
                  </span>
                </a>
              )
            })}
          </div>
        </div>
      </section>

      {/* ELEVATED STATS BAND WITH FAINT LIME RINGS */}
      <section className="mx-auto max-w-[1140px] px-5 pb-12 sm:px-8">
        <div className="relative overflow-hidden rounded-[28px] border border-[#d4f56a]/20 bg-[#171a15] px-6 py-12 sm:px-10 sm:py-16">
          {/* Decorative faint lime rings */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -top-32 -right-28 h-[340px] w-[340px] rounded-full border border-[#d4f56a]/12"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -top-20 -right-16 h-[220px] w-[220px] rounded-full border border-[#d4f56a]/10"
          />

          <div className="relative grid grid-cols-1 items-end gap-8 lg:grid-cols-[1.2fr_0.8fr]">
            <h2 className="text-[clamp(28px,3.2vw,42px)] font-bold leading-[1.06] tracking-[-0.03em] text-[#f3f4ee]">
              Resultados respaldados por ejecución real.{' '}
              <span className="heading-grey">Sin teoría vacía.</span>
            </h2>

            <div className="flex items-center justify-between gap-4 rounded-[20px] border border-white/10 bg-[#10120f] p-4">
              <div className="flex items-center gap-3.5">
                <img
                  src={profile.photoPath}
                  alt="Wuinder Ibarra"
                  className="h-12 w-12 rounded-full object-cover object-[50%_18%] ring-2 ring-[#d4f56a]/40"
                />
                <div>
                  <div className="text-sm font-bold text-[#f3f4ee]">
                    Dirección + Tecnología
                  </div>
                  <div className="text-xs text-[#989c91]">
                    {profile.location} · {profile.workMode}
                  </div>
                </div>
              </div>
              <a
                href={profile.cvPdfPath}
                download="CV_Wuinder_Ibarra.pdf"
                aria-label="Descargar CV PDF"
                className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#d4f56a] text-[#151613] transition-transform hover:rotate-45"
              >
                <ArrowUpRight className="h-4 w-4" />
              </a>
            </div>
          </div>

          {/* Three Count-Up Numbers with Hairline Dividers */}
          <div className="relative mt-12 grid grid-cols-1 divide-y divide-white/10 border-t border-white/10 pt-8 md:grid-cols-3 md:divide-x md:divide-y-0">
            {statsBand.map((stat, idx) => (
              <div
                key={stat.label}
                className={`py-5 md:py-0 ${idx === 0 ? 'md:pr-8' : idx === 1 ? 'md:px-8' : 'md:pl-8'}`}
              >
                <div className="text-[clamp(42px,4.2vw,60px)] font-bold leading-[0.95] tracking-[-0.045em] text-[#f3f4ee]">
                  <CountUp target={stat.target} suffix={stat.suffix} />
                </div>
                <p className="mt-3 text-[14.5px] leading-[1.5] text-[#989c91]">
                  {stat.label}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  )
}
