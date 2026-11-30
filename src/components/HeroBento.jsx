import { ArrowUpRight, Copy, Check, Linkedin, Download } from 'lucide-react'
import { profile, marqueeCompanies } from '../data/profileData'

function MarqueeGlyph({ index }) {
  const shapes = [
    <circle key="c" cx="8" cy="8" r="5" stroke="currentColor" strokeWidth="1.6" fill="none" />,
    <rect key="r" x="3" y="3" width="10" height="10" rx="2" stroke="currentColor" strokeWidth="1.6" fill="none" />,
    <path key="p" d="M8 2L14 13H2L8 2Z" stroke="currentColor" strokeWidth="1.6" fill="none" />,
    <path key="d" d="M8 2L14 8L8 14L2 8L8 2Z" stroke="currentColor" strokeWidth="1.6" fill="none" />,
  ]
  return (
    <svg width="16" height="16" viewBox="0 0 16 16" className="text-[#d4f56a]/80" aria-hidden="true">
      {shapes[index % shapes.length]}
    </svg>
  )
}

export default function HeroBento({ onCopyEmail, copiedEmail }) {
  return (
    <section id="perfil" className="mx-auto max-w-[1140px] px-5 pt-10 pb-6 sm:px-8 sm:pt-14">
      {/* Signature 3-Column Hero: 1fr 1.15fr 0.95fr */}
      <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-[1fr_1.15fr_0.95fr] lg:gap-8">
        {/* LEFT COLUMN: Greeting, 2-line uppercase name, 2-line offer, 1 lime pill */}
        <div className="space-y-5">
          <p className="text-[17px] font-medium text-[#989c91]">{profile.greeting}</p>

          <h1 className="text-[clamp(44px,5vw,64px)] font-extrabold leading-[0.95] tracking-[-0.035em] text-[#f3f4ee] uppercase">
            <span className="block">{profile.firstName}</span>
            <span className="block">{profile.lastName}</span>
          </h1>

          <p className="max-w-[30ch] text-[16px] leading-[1.6] text-[#989c91]">
            {profile.offer}
          </p>

          <div className="flex flex-wrap items-center gap-3 pt-2">
            <a
              href={profile.cvPdfPath}
              download="CV_Wuinder_Ibarra.pdf"
              className="pill-btn pill-lime"
            >
              <span>Descargar CV</span>
              <span className="pill-disc">
                <Download className="h-4 w-4" />
              </span>
            </a>
          </div>
        </div>

        {/* CENTER COLUMN: Portrait Card with 2 floating round social buttons + live availability */}
        <div className="mx-auto w-full max-w-[380px] rounded-[24px] border border-white/10 bg-[#171a15] p-[14px] shadow-[0_24px_60px_rgba(0,0,0,0.45)]">
          <div className="relative overflow-hidden rounded-[18px] bg-[#0e100d]">
            <img
              src={profile.photoPath}
              alt="Retrato de Wuinder Ibarra"
              className="aspect-[4/5] w-full object-cover object-[50%_18%]"
            />

            {/* Two stacked 42px round buttons at top-right */}
            <div className="absolute top-3 right-3 flex flex-col gap-2">
              <button
                type="button"
                onClick={onCopyEmail}
                title="Copiar correo electrónico"
                aria-label="Copiar correo electrónico"
                className="flex h-[42px] w-[42px] cursor-pointer items-center justify-center rounded-full border border-white/15 bg-[#10120f]/90 text-[#f3f4ee] shadow-lg backdrop-blur-md transition-all hover:border-[#d4f56a] hover:bg-[#d4f56a] hover:text-[#151613]"
              >
                {copiedEmail ? <Check className="h-4 w-4" /> : <Copy className="h-4 w-4" />}
              </button>

              <a
                href={profile.linkedin}
                target="_blank"
                rel="noreferrer"
                title="Ver LinkedIn"
                aria-label="Abrir perfil de LinkedIn"
                className="flex h-[42px] w-[42px] cursor-pointer items-center justify-center rounded-full border border-white/15 bg-[#10120f]/90 text-[#f3f4ee] shadow-lg backdrop-blur-md transition-all hover:border-[#d4f56a] hover:bg-[#d4f56a] hover:text-[#151613]"
              >
                <Linkedin className="h-4 w-4" />
              </a>
            </div>
          </div>

          {/* Availability line below portrait */}
          <div className="mt-3.5 flex items-center gap-2.5 px-1.5 pb-1 text-[12.5px] font-medium text-[#d4d7cd]">
            <span className="relative flex h-2.5 w-2.5 shrink-0">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#74d124] opacity-75" />
              <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-[#74d124]" />
            </span>
            <span className="truncate">{profile.availability}</span>
          </div>
        </div>

        {/* RIGHT COLUMN: Ruled recognition line, 2-tone role, 1 inline proof number */}
        <div className="hidden flex-col justify-center gap-8 lg:flex">
          <div className="border-l-2 border-[#d4f56a] pl-4">
            <div className="font-mono-data text-[12px] uppercase tracking-wider text-[#989c91]">
              {profile.recognitionLabel}
            </div>
            <div className="mt-1 text-[15px] font-semibold text-[#f3f4ee]">
              {profile.recognitionValue}
            </div>
          </div>

          <div className="text-[clamp(30px,2.65vw,38px)] leading-[1.03] tracking-[-0.025em] uppercase">
            <div className="font-bold text-[#f3f4ee]">{profile.roleTop}</div>
            <div className="font-medium text-[#6c7065]">{profile.roleBottom}</div>
          </div>

          <div className="flex items-baseline gap-3 border-t border-white/10 pt-5">
            <span className="font-mono-data text-[26px] font-bold tracking-tight text-[#d4f56a]">
              {profile.proofNumber}
            </span>
            <span className="text-[13.5px] leading-snug text-[#989c91]">
              {profile.proofLabel}
            </span>
          </div>
        </div>
      </div>

      {/* CLIENT / COMPANIES WORDMARK MARQUEE */}
      <div className="mt-14 border-t border-white/10 pt-7 sm:mt-16">
        <div className="grid grid-cols-1 items-center gap-5 md:grid-cols-[240px_1fr]">
          <p className="text-[13px] leading-snug text-[#989c91]">
            Empresas donde he liderado Marketing, Ventas y Crecimiento
          </p>

          <div className="marquee-mask overflow-hidden">
            <div className="marquee-track items-center gap-10">
              {[...marqueeCompanies, ...marqueeCompanies].map((c, idx) => (
                <div
                  key={`${c.name}-${idx}`}
                  className="flex shrink-0 items-center gap-2.5 text-[#d4d7cd]/85 transition-colors hover:text-[#d4f56a]"
                >
                  <MarqueeGlyph index={idx} />
                  <span
                    className={
                      c.style === 'mono'
                        ? 'font-mono-data text-[14px] tracking-widest uppercase'
                        : c.style === 'spaced'
                          ? 'text-[13px] font-semibold tracking-[0.2em] uppercase'
                          : c.style === 'lower'
                            ? 'text-[17px] font-bold tracking-tight lowercase'
                            : c.style === 'twoweight'
                              ? 'text-[16px] font-medium tracking-tight'
                              : 'text-[15px] font-extrabold tracking-tight uppercase'
                    }
                  >
                    {c.name}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
