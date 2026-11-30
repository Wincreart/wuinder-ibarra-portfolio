import { useState } from 'react'
import { Check, GraduationCap } from 'lucide-react'
import { techStack, education, complementaryCourses } from '../data/profileData'

export default function SkillsBento() {
  const [courseTab, setCourseTab] = useState(complementaryCourses[0].id)
  const activeTrack =
    complementaryCourses.find((c) => c.id === courseTab) || complementaryCourses[0]

  return (
    <section
      id="stack"
      className="mx-auto max-w-[1140px] border-t border-white/10 px-5 py-20 sm:px-8 sm:py-24"
    >
      <div className="mb-12">
        <h2 className="max-w-[22ch] text-[clamp(28px,3.2vw,44px)] font-bold leading-[1.04] tracking-[-0.034em] text-[#f3f4ee]">
          Stack MarTech y formación continua.{' '}
          <span className="heading-grey">Herramientas que domino en producción.</span>
        </h2>
      </div>

      {/* Stack Grid */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {techStack.map((group) => (
          <div
            key={group.category}
            className="rounded-[24px] border border-white/10 bg-[#171a15] p-6 transition-colors hover:border-[#d4f56a]/35"
          >
            <div className="flex items-center gap-2.5">
              <span className="flex h-6 w-6 items-center justify-center rounded-full bg-[#d4f56a] text-[#151613]">
                <Check className="h-3.5 w-3.5 stroke-[3]" />
              </span>
              <h3 className="text-[16px] font-bold text-[#f3f4ee]">{group.category}</h3>
            </div>
            <div className="mt-4 flex flex-wrap gap-2">
              {group.tools.map((tool) => (
                <span
                  key={tool}
                  className="font-mono-data rounded-full border border-white/10 bg-[#10120f] px-3 py-1.5 text-[12px] text-[#d4d7cd]"
                >
                  {tool}
                </span>
              ))}
            </div>
          </div>
        ))}
      </div>

      {/* Education & Complementary Training Split */}
      <div className="mt-8 grid grid-cols-1 gap-5 lg:grid-cols-12">
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:col-span-5 lg:grid-cols-1">
          {education.map((edu) => (
            <div
              key={edu.institution}
              className="rounded-[24px] border border-white/10 bg-[#171a15] p-6"
            >
              <div className="flex items-center justify-between">
                <span className="flex h-10 w-10 items-center justify-center rounded-full bg-[#d4f56a]/15 text-[#d4f56a]">
                  <GraduationCap className="h-5 w-5" />
                </span>
                <span className="font-mono-data text-[12px] text-[#d4f56a]">
                  {edu.period}
                </span>
              </div>
              <h3 className="mt-4 text-[19px] font-bold text-[#f3f4ee]">
                {edu.institution}
              </h3>
              <p className="mt-1 text-[13.5px] font-semibold text-[#d4d7cd]">
                {edu.program}
              </p>
              <p className="mt-2 text-[13.5px] leading-relaxed text-[#989c91]">
                {edu.description}
              </p>
            </div>
          ))}
        </div>

        <div className="rounded-[24px] border border-white/10 bg-[#171a15] p-6 sm:p-7 lg:col-span-7">
          <h3 className="text-[19px] font-bold text-[#f3f4ee]">
            Formación complementaria{' '}
            <span className="heading-grey">(19 cursos)</span>
          </h3>

          <div className="mt-4 flex flex-wrap gap-2">
            {complementaryCourses.map((track) => {
              const active = track.id === activeTrack.id
              return (
                <button
                  key={track.id}
                  type="button"
                  onClick={() => setCourseTab(track.id)}
                  className={`min-h-[38px] cursor-pointer rounded-full px-3.5 text-[12.5px] font-semibold transition-colors ${
                    active
                      ? 'bg-[#d4f56a] text-[#151613]'
                      : 'border border-white/12 bg-[#10120f] text-[#989c91] hover:text-white'
                  }`}
                >
                  {track.category}
                </button>
              )
            })}
          </div>

          <div className="mt-5 flex flex-wrap gap-2.5">
            {activeTrack.courses.map((course) => (
              <span
                key={course}
                className="rounded-xl border border-white/10 bg-[#10120f] px-3.5 py-2 text-[13px] font-medium text-[#d4d7cd]"
              >
                {course}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
