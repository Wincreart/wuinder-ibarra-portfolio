import {
  ArrowUpRight,
  ChevronLeft,
  ChevronRight,
  Globe,
  LayoutGrid,
  MoveHorizontal,
} from 'lucide-react'
import { brandContact, roomOrder } from '../data/studioData'

export default function StudioHUD({
  lang,
  onChangeLang,
  hud,
  rooms,
  currentRoomId,
  onSelectRoom,
  onPrevRoom,
  onNextRoom,
  onOpenIndex,
  onOpenContact,
}) {
  const activeRoom = rooms[currentRoomId]

  return (
    <>
      {/* TOP FLOATING SKYLRK-INSPIRED HUD BAR */}
      <header className="pointer-events-none fixed inset-x-0 top-0 z-30 p-3.5 sm:p-5">
        <div className="mx-auto flex max-w-[1440px] items-center justify-between gap-2.5">
          {/* Brand Wordmark */}
          <button
            type="button"
            onClick={() => onSelectRoom('lobby')}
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

        {/* DISCREET ARCHITECTURAL ROOM TITLE (Top-Left below bar) */}
        <div className="mx-auto mt-3 max-w-[1440px]">
          <div className="inline-flex max-w-[92vw] flex-col rounded-2xl border border-white/10 bg-[#0b0d0a]/62 px-3.5 py-2 backdrop-blur-md sm:max-w-md sm:px-4 sm:py-2.5">
            <div className="flex items-center gap-2">
              <span className="font-mono-data text-[11px] font-semibold text-[#d4f56a]">
                {activeRoom.num} / 04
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

      {/* BOTTOM DRAKE-RELATED-STYLE ROOM NAVIGATOR DOCK */}
      <footer className="pointer-events-none fixed inset-x-0 bottom-0 z-30 px-3 pb-3.5 sm:px-5 sm:pb-5">
        <div className="mx-auto flex max-w-[1440px] flex-col items-center gap-2">
          {/* Subtle interaction hint */}
          <div className="font-mono-data flex items-center gap-1.5 rounded-full bg-[#0b0d0a]/65 px-3 py-1 text-[10.5px] tracking-wide text-[#b5b9ae] backdrop-blur-sm">
            <MoveHorizontal className="h-3 w-3 text-[#d4f56a] md:hidden" />
            <span className="md:hidden">{hud.swipeHint}</span>
            <span className="hidden md:inline">{hud.clickHint}</span>
          </div>

          {/* Room Navigation Bar */}
          <nav
            aria-label="Room navigation"
            className="hud-glass pointer-events-auto flex max-w-full items-center gap-1 rounded-full p-1.5 shadow-[0_18px_50px_rgba(0,0,0,0.65)]"
          >
            <button
              type="button"
              onClick={onPrevRoom}
              aria-label={hud.prevRoom}
              className="flex h-9 w-9 shrink-0 cursor-pointer items-center justify-center rounded-full text-[#d4d7cd] transition-colors hover:bg-white/10 hover:text-[#d4f56a]"
            >
              <ChevronLeft className="h-4 w-4" />
            </button>

            <div className="flex items-center gap-1">
              {roomOrder.map((id) => {
                const r = rooms[id]
                const active = id === currentRoomId
                return (
                  <button
                    key={id}
                    type="button"
                    onClick={() => onSelectRoom(id)}
                    aria-current={active ? 'page' : undefined}
                    className={`flex min-h-[36px] cursor-pointer items-center gap-1.5 rounded-full px-3 text-[12px] font-semibold transition-all sm:px-4 sm:text-[13px] ${
                      active
                        ? 'bg-[#d4f56a] text-[#111310] shadow-[0_0_20px_rgba(212,245,106,0.35)]'
                        : 'text-[#b5b9ae] hover:bg-white/8 hover:text-[#f3f4ee]'
                    }`}
                  >
                    <span
                      className={`font-mono-data text-[10.5px] ${
                        active ? 'text-[#111310]/80' : 'text-[#6c7065]'
                      }`}
                    >
                      {r.num}
                    </span>
                    <span className={active ? 'inline' : 'hidden sm:inline'}>
                      {r.shortName}
                    </span>
                  </button>
                )
              })}
            </div>

            <button
              type="button"
              onClick={onNextRoom}
              aria-label={hud.nextRoom}
              className="flex h-9 w-9 shrink-0 cursor-pointer items-center justify-center rounded-full text-[#d4d7cd] transition-colors hover:bg-white/10 hover:text-[#d4f56a]"
            >
              <ChevronRight className="h-4 w-4" />
            </button>
          </nav>
        </div>
      </footer>
    </>
  )
}
