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
    <header className="pointer-events-none fixed inset-x-0 top-0 z-30 p-3 sm:p-5">
      <div className="mx-auto flex max-w-[1440px] items-center justify-between gap-2">
        {/* Brand Wordmark -> always returns to Home (The Residence) */}
        <button
          type="button"
          onClick={() => onSelectRoom('residence')}
          className="hud-glass pointer-events-auto flex cursor-pointer items-center gap-2 rounded-full py-1.5 pr-3 pl-1.5 transition-colors hover:border-[#d4f56a]/50 sm:gap-2.5 sm:pr-4 sm:pl-2"
        >
          <span className="relative flex h-7 w-7 items-center justify-center rounded-full bg-[#d4f56a] sm:h-8 sm:w-8">
            <span className="h-2 w-2 translate-x-0.5 -translate-y-0.5 rounded-full bg-[#111310] sm:h-2.5 sm:w-2.5" />
          </span>
          <span className="text-[12.5px] font-extrabold tracking-tight text-[#f3f4ee] sm:text-[14.5px]">
            {brandContact.brandName}
          </span>
          <span className="font-mono-data hidden rounded-full bg-[#d4f56a]/15 px-2 py-0.5 text-[10px] font-semibold tracking-wider text-[#d4f56a] sm:inline-block">
            {brandContact.studioTag}
          </span>
        </button>

        {/* Right Action Cluster */}
        <div className="pointer-events-auto flex items-center gap-1.5 sm:gap-2">
          {/* Quick Index Button */}
          <button
            type="button"
            onClick={onOpenIndex}
            aria-label={hud.quickIndex}
            className="hud-glass inline-flex min-h-[38px] min-w-[38px] cursor-pointer items-center justify-center gap-2 rounded-full px-2.5 text-[12.5px] font-semibold text-[#f3f4ee] transition-colors hover:border-[#d4f56a]/60 hover:text-[#d4f56a] sm:min-h-[40px] sm:px-3.5"
          >
            <LayoutGrid className="h-3.5 w-3.5 text-[#d4f56a]" />
            <span className="hidden sm:inline">{hud.quickIndex}</span>
          </button>

          {/* ES / EN Switch */}
          <div
            role="group"
            aria-label={hud.langAria}
            className="hud-glass inline-flex items-center gap-0.5 rounded-full p-0.5 sm:p-1"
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
                  className={`min-h-[28px] min-w-[28px] cursor-pointer rounded-full px-1.5 text-[10.5px] font-bold tracking-wider uppercase transition-colors sm:min-h-[30px] sm:min-w-[32px] sm:px-2 sm:text-[11px] ${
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
            aria-label={hud.contact}
            className="inline-flex min-h-[38px] cursor-pointer items-center gap-2 rounded-full bg-[#d4f56a] p-1 text-[12.5px] font-bold text-[#111310] shadow-[0_8px_24px_rgba(212,245,106,0.28)] transition-all hover:bg-[#c6ea52] active:scale-95 sm:min-h-[40px] sm:py-1 sm:pr-1.5 sm:pl-3.5"
          >
            <span className="hidden sm:inline">{hud.contact}</span>
            <span className="flex h-7 w-7 items-center justify-center rounded-full bg-[#111310] text-[#d4f56a]">
              <ArrowUpRight className="h-3.5 w-3.5" />
            </span>
          </button>
        </div>
      </div>

      {/* DISCREET ARCHITECTURAL PAGE NUMBER & ROOM TITLE */}
      <div className="mx-auto mt-2.5 max-w-[1440px] sm:mt-3">
        <div className="pointer-events-auto inline-flex max-w-[88vw] cursor-text select-text flex-col rounded-2xl border border-white/10 bg-[#0b0d0a]/62 px-3 py-1.5 backdrop-blur-md sm:max-w-md sm:px-4 sm:py-2.5">
          <div className="flex items-center gap-2">
            <span className="font-mono-data text-[10.5px] font-semibold text-[#d4f56a] sm:text-[11px]">
              {activeRoom.num} / {hud.totalPages}
            </span>
            <span className="h-1 w-1 rounded-full bg-white/30" />
            <span className="text-[12px] font-bold tracking-tight text-[#f3f4ee] uppercase sm:text-[14px]">
              {activeRoom.name}
            </span>
          </div>
          <p className="mt-0.5 text-[11px] leading-snug text-[#b5b9ae] sm:text-[12.5px]">
            {activeRoom.tagline}
          </p>
        </div>
      </div>
    </header>
  )
}
