import { ArrowUpRight, Globe, LayoutGrid } from 'lucide-react'
import { brandContact } from '../data/studioData'

export default function StudioHUD({
  lang,
  onChangeLang,
  hud,
  rooms,
  currentRoomId,
  onSelectRoom,
  onOpenIndex,
  onOpenContact,
}) {
  const activeRoom = rooms[currentRoomId]

  return (
    <header className="pointer-events-none fixed inset-x-0 top-0 z-30 p-3.5 sm:p-5">
      <div className="mx-auto flex max-w-[1440px] items-center justify-between gap-2.5">
        {/* Brand Wordmark -> always returns to Home (The Residence) */}
        <button
          type="button"
          onClick={() => onSelectRoom('residence')}
          className="hud-glass pointer-events-auto flex cursor-pointer items-center gap-2.5 rounded-full py-1.5 pr-4 pl-2 transition-colors hover:border-[#d4f56a]/50"
        >
          <span className="relative flex h-8 w-8 items-center justify-center rounded-full bg-[#d4f56a]">
            <span className="h-2.5 w-2.5 translate-x-0.5 -translate-y-0.5 rounded-full bg-[#111310]" />
          </span>
          <span className="text-[13.5px] font-extrabold tracking-tight text-[#f3f4ee] sm:text-[14.5px]">
            {brandContact.brandName}
          </span>
          <span className="font-mono-data hidden rounded-full bg-[#d4f56a]/15 px-2 py-0.5 text-[10px] font-semibold tracking-wider text-[#d4f56a] sm:inline-block">
            {brandContact.studioTag}
          </span>
        </button>

        {/* Right Action Cluster */}
        <div className="pointer-events-auto flex items-center gap-2">
          {/* Quick Index Button */}
          <button
            type="button"
            onClick={onOpenIndex}
            className="hud-glass inline-flex min-h-[40px] cursor-pointer items-center gap-2 rounded-full px-3.5 text-[12.5px] font-semibold text-[#f3f4ee] transition-colors hover:border-[#d4f56a]/60 hover:text-[#d4f56a]"
          >
            <LayoutGrid className="h-3.5 w-3.5 text-[#d4f56a]" />
            <span className="hidden sm:inline">{hud.quickIndex}</span>
          </button>

          {/* ES / EN Switch */}
          <div
            role="group"
            aria-label={hud.langAria}
            className="hud-glass inline-flex items-center gap-0.5 rounded-full p-1"
          >
            <Globe
              className="mr-0.5 ml-1.5 hidden h-3.5 w-3.5 text-[#989c91] sm:block"
              aria-hidden="true"
            />
            {['es', 'en'].map((code) => {
              const active = lang === code
              return (
                <button
                  key={code}
                  type="button"
                  onClick={() => onChangeLang(code)}
                  aria-pressed={active}
                  className={`min-h-[30px] min-w-[32px] cursor-pointer rounded-full px-2 text-[11px] font-bold tracking-wider uppercase transition-colors ${
                    active
                      ? 'bg-[#d4f56a] text-[#111310]'
                      : 'text-[#a6a99f] hover:text-[#f3f4ee]'
                  }`}
                >
                  {code}
                </button>
              )
            })}
          </div>

          {/* Direct Contact Pill */}
          <button
            type="button"
            onClick={onOpenContact}
            className="inline-flex min-h-[40px] cursor-pointer items-center gap-2 rounded-full bg-[#d4f56a] py-1 pr-1.5 pl-3.5 text-[12.5px] font-bold text-[#111310] shadow-[0_8px_24px_rgba(212,245,106,0.28)] transition-all hover:bg-[#c6ea52] active:scale-95"
          >
            <span className="hidden sm:inline">{hud.contact}</span>
            <span className="flex h-7 w-7 items-center justify-center rounded-full bg-[#111310] text-[#d4f56a]">
              <ArrowUpRight className="h-3.5 w-3.5" />
            </span>
          </button>
        </div>
      </div>

      {/* DISCREET ARCHITECTURAL PAGE NUMBER & ROOM TITLE */}
      <div className="mx-auto mt-3 max-w-[1440px]">
        <div className="inline-flex max-w-[92vw] flex-col rounded-2xl border border-white/10 bg-[#0b0d0a]/62 px-3.5 py-2 backdrop-blur-md sm:max-w-md sm:px-4 sm:py-2.5">
          <div className="flex items-center gap-2">
            <span className="font-mono-data text-[11px] font-semibold text-[#d4f56a]">
              {activeRoom.num} / {hud.totalPages}
            </span>
            <span className="h-1 w-1 rounded-full bg-white/30" />
            <span className="text-[13px] font-bold tracking-tight text-[#f3f4ee] uppercase sm:text-[14px]">
              {activeRoom.name}
            </span>
          </div>
          <p className="mt-0.5 text-[11.5px] leading-snug text-[#b5b9ae] sm:text-[12.5px]">
            {activeRoom.tagline}
          </p>
        </div>
      </div>
    </header>
  )
}
