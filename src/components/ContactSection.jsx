import { ArrowUpRight, Copy, Check, Download, Linkedin, Mail, Phone, ArrowUp } from 'lucide-react'

export default function ContactSection({ profile, nav, section, onCopy, copiedKey }) {
  return (
    <div id="contacto" className="mx-auto max-w-[1140px] px-5 pt-4 pb-6 sm:px-8 sm:pb-10">
      {/* SIGNATURE LIME CTA BAND */}
      <section className="rounded-[28px] bg-[#d4f56a] px-6 py-12 text-[#151613] sm:px-12 sm:py-16">
        <div className="grid grid-cols-1 items-end gap-8 lg:grid-cols-[1.2fr_0.8fr]">
          <div>
            <p className="font-mono-data text-[12.5px] font-medium uppercase tracking-wider text-[#2b2d28]">
              {profile.location} · {profile.workMode}
            </p>
            <h2 className="mt-3 text-[clamp(30px,3.8vw,48px)] font-bold leading-[1.03] tracking-[-0.032em] text-[#151613]">
              {section.ctaTitleMain}{' '}
              <span className="text-[#4a5425]">{section.ctaTitleMuted}</span>
            </h2>
          </div>

          <div className="flex flex-wrap items-center gap-3 lg:justify-end">
            <a
              href={`https://wa.me/${profile.phoneRaw}`}
              target="_blank"
              rel="noreferrer"
              className="pill-btn pill-dark"
            >
              <span>{section.whatsappLabel}</span>
              <span className="pill-disc">
                <ArrowUpRight className="h-4 w-4" />
              </span>
            </a>

            <a
              href={profile.cvPdfPath}
              download={profile.cvPdfFilename}
              className="inline-flex min-h-[48px] cursor-pointer items-center gap-2 rounded-full border border-[#151613]/25 bg-[#151613]/5 px-5 text-[14px] font-semibold text-[#151613] transition-colors hover:bg-[#151613]/12"
            >
              <Download className="h-4 w-4" />
              {section.cvButtonLabel}
            </a>
          </div>
        </div>

        {/* Direct copy contact strip */}
        <div className="mt-10 grid grid-cols-1 gap-3 border-t border-[#151613]/15 pt-6 sm:grid-cols-2">
          <button
            type="button"
            onClick={() => onCopy(profile.email, 'email')}
            className="flex cursor-pointer items-center justify-between gap-3 rounded-2xl border border-[#151613]/15 bg-[#151613]/6 px-4 py-3.5 text-left transition-colors hover:bg-[#151613]/12"
          >
            <span className="flex min-w-0 items-center gap-3">
              <Mail className="h-4 w-4 shrink-0 text-[#151613]" />
              <span className="truncate text-[14.5px] font-semibold text-[#151613]">
                {profile.email}
              </span>
            </span>
            <span className="font-mono-data inline-flex shrink-0 items-center gap-1.5 text-[12px] font-semibold text-[#2b2d28]">
              {copiedKey === 'email' ? (
                <>
                  <Check className="h-3.5 w-3.5" />
                  {section.copiedLabel}
                </>
              ) : (
                <>
                  <Copy className="h-3.5 w-3.5" />
                  {section.copyLabel}
                </>
              )}
            </span>
          </button>

          <button
            type="button"
            onClick={() => onCopy(profile.phone, 'phone')}
            className="flex cursor-pointer items-center justify-between gap-3 rounded-2xl border border-[#151613]/15 bg-[#151613]/6 px-4 py-3.5 text-left transition-colors hover:bg-[#151613]/12"
          >
            <span className="flex min-w-0 items-center gap-3">
              <Phone className="h-4 w-4 shrink-0 text-[#151613]" />
              <span className="truncate text-[14.5px] font-semibold text-[#151613]">
                {profile.phone}
              </span>
            </span>
            <span className="font-mono-data inline-flex shrink-0 items-center gap-1.5 text-[12px] font-semibold text-[#2b2d28]">
              {copiedKey === 'phone' ? (
                <>
                  <Check className="h-3.5 w-3.5" />
                  {section.copiedLabel}
                </>
              ) : (
                <>
                  <Copy className="h-3.5 w-3.5" />
                  {section.copyLabel}
                </>
              )}
            </span>
          </button>
        </div>
      </section>

      {/* INSET DARK FOOTER PANEL */}
      <footer className="mt-4 rounded-[24px] border border-white/10 bg-[#0b0d0a] px-6 py-10 sm:px-10">
        <div className="grid grid-cols-1 gap-8 md:grid-cols-4">
          <div className="md:col-span-2">
            <div className="flex items-center gap-3">
              <span className="relative flex h-8 w-8 items-center justify-center rounded-full bg-[#d4f56a]">
                <span className="h-2.5 w-2.5 translate-x-1 -translate-y-0.5 rounded-full bg-[#151613]" />
              </span>
              <span className="text-[15px] font-bold text-[#f3f4ee]">{profile.name}</span>
            </div>
            <p className="mt-3 max-w-[42ch] text-[13.5px] leading-relaxed text-[#989c91]">
              {profile.headline}
            </p>
          </div>

          <div>
            <div className="font-mono-data text-[11.5px] uppercase tracking-wider text-[#6c7065]">
              {section.footerNavTitle}
            </div>
            <ul className="mt-3 space-y-2 text-[13.5px] text-[#d4d7cd]">
              {nav.items.slice(0, 4).map((item) => (
                <li key={item.id}>
                  <a href={`#${item.id}`} className="hover:text-[#d4f56a]">
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <div className="font-mono-data text-[11.5px] uppercase tracking-wider text-[#6c7065]">
              {section.footerContactTitle}
            </div>
            <ul className="mt-3 space-y-2 text-[13.5px] text-[#d4d7cd]">
              <li>{profile.location}</li>
              <li>
                <a href={`mailto:${profile.email}`} className="hover:text-[#d4f56a]">
                  {profile.email}
                </a>
              </li>
              <li>
                <a
                  href={profile.linkedin}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1.5 hover:text-[#d4f56a]"
                >
                  <Linkedin className="h-3.5 w-3.5" />
                  LinkedIn
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-8 flex flex-wrap items-center justify-between gap-4 border-t border-white/10 pt-6 text-[12.5px] text-[#6c7065]">
          <span>
            © {new Date().getFullYear()} {profile.name}. {section.footerRights}
          </span>
          <a
            href="#perfil"
            className="inline-flex items-center gap-1.5 rounded-full border border-white/12 px-3.5 py-1.5 text-[12px] font-medium text-[#d4d7cd] hover:border-[#d4f56a] hover:text-[#d4f56a]"
          >
            {section.backToTop}
            <ArrowUp className="h-3.5 w-3.5" />
          </a>
        </div>
      </footer>
    </div>
  )
}
