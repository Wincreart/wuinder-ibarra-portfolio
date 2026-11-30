import { useState } from 'react'
import { Plus } from 'lucide-react'
import { faqs } from '../data/profileData'

export default function EducationAndSoftSkills() {
  const [openIdx, setOpenIdx] = useState(0)

  return (
    <section
      id="faq"
      className="mx-auto max-w-[1140px] border-t border-white/10 px-5 py-20 sm:px-8 sm:py-24"
    >
      <div className="grid grid-cols-1 gap-12 lg:grid-cols-[0.82fr_1.18fr] lg:gap-14">
        {/* Left Sticky Intro */}
        <div className="lg:sticky lg:top-28 lg:self-start">
          <h2 className="text-[clamp(28px,3.1vw,44px)] font-bold leading-[1.04] tracking-[-0.034em] text-[#f3f4ee]">
            Preguntas frecuentes.{' '}
            <span className="heading-grey">
              Respuestas directas para reclutadores y fundadores.
            </span>
          </h2>
          <p className="mt-4 max-w-[36ch] text-[15.5px] leading-[1.6] text-[#989c91]">
            Todo lo clave sobre mi experiencia, disponibilidad y forma de liderar áreas de
            crecimiento.
          </p>
        </div>

        {/* Single-open Accordion with 40px Lime Rotating Plus Disc */}
        <div className="divide-y divide-white/10 border-y border-white/10">
          {faqs.map((item, idx) => {
            const isOpen = openIdx === idx
            return (
              <div key={item.q} className="py-5">
                <button
                  type="button"
                  onClick={() => setOpenIdx(isOpen ? -1 : idx)}
                  aria-expanded={isOpen}
                  className="flex w-full cursor-pointer items-center justify-between gap-4 text-left"
                >
                  <span className="text-[17px] font-semibold leading-snug text-[#f3f4ee] sm:text-[18.5px]">
                    {item.q}
                  </span>
                  <span
                    className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-full transition-all duration-200 ${
                      isOpen
                        ? 'rotate-45 bg-[#d4f56a] text-[#151613]'
                        : 'border border-white/14 bg-[#171a15] text-[#f3f4ee]'
                    }`}
                  >
                    <Plus className="h-4 w-4" />
                  </span>
                </button>

                <div className="accordion-panel" data-open={isOpen}>
                  <div className="accordion-inner">
                    <p className="max-w-[60ch] pt-3.5 text-[15px] leading-[1.62] text-[#989c91]">
                      {item.a}
                    </p>
                  </div>
                </div>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
