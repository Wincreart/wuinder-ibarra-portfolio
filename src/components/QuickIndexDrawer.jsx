import { ArrowUpRight, ExternalLink, Sparkles, X } from 'lucide-react'
import { brandContact, roomImages, roomOrder } from '../data/studioData'

export default function QuickIndexDrawer({
  open,
  onClose,
  quickIndex,
  rooms,
  currentRoomId,
  onJumpRoom,
  onOpenHotspotModal,
  onOpenContact,
  hud,
}) {
  if (!open) return null

  return (
    <div
      role="dialog"
      aria-modal="true"
      className="fixed inset-0 z-50 flex justify-end bg-black/72 backdrop-blur-sm"
      onClick={onClose}
    >
      <aside
        onClick={(e) => e.stopPropagation()}
        className="drawer-enter studio-scroll flex h-full w-full max-w-xl flex-col overflow-y-auto border-l border-[#d4f56a]/25 bg-[#0e110c]/96 p-5 shadow-2xl sm:p-7"
      >
        {/* Header */}
        <div className="flex items-start justify-between gap-4 border-b border-white/10 pb-5">
          <div>
            <span className="font-mono-data text-[11px] font-semibold tracking-wider text-[#d4f56a] uppercase">
              {quickIndex.eyebrow}
            </span>
            <h2 className="mt-1 text-2xl font-extrabold tracking-tight text-[#f3f4ee]">
              {quickIndex.title}
            </h2>
            <p className="mt-1 text-[13.5px] text-[#989c91]">{quickIndex.subtitle}</p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label={hud.close}
            className="flex h-10 w-10 shrink-0 cursor-pointer items-center justify-center rounded-full border border-white/15 bg-[#181c16] text-[#f3f4ee] transition-colors hover:border-[#d4f56a] hover:bg-[#d4f56a] hover:text-[#111310]"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        {/* Full 7-Space Visual Directory */}
        <div className="mt-6">
          <div className="font-mono-data mb-3 text-[11px] font-semibold tracking-wider text-[#989c91] uppercase">
            {quickIndex.roomsTitle}
          </div>

          <div className="space-y-3">
            {roomOrder.map((id) => {
              const r = rooms[id]
              const isCurrent = id === currentRoomId
              const modalOrExternal = r.hotspots.filter(
                (spot) => spot.action === 'modal' || spot.action === 'external',
              )

              return (
                <div
                  key={id}
                  className={`overflow-hidden rounded-2xl border transition-colors ${
                    isCurrent
                      ? 'border-[#d4f56a]/65 bg-[#161b13]'
                      : 'border-white/10 bg-[#141712] hover:border-white/25'
                  }`}
                >
                  <button
                    type="button"
                    onClick={() => {
                      onJumpRoom(id)
                      onClose()
                    }}
                    className="group flex w-full cursor-pointer items-center gap-3.5 p-3 text-left"
                  >
                    <img
                      src={roomImages[id]}
                      alt={r.name}
                      className="h-14 w-24 shrink-0 rounded-xl object-cover ring-1 ring-white/10"
                    />
                    <div className="min-w-0 flex-1">
                      <div className="flex items-center gap-2">
                        <span className="font-mono-data text-[11px] font-bold text-[#d4f56a]">
                          {r.num}
                        </span>
                        <span className="text-[14.5px] font-bold text-[#f3f4ee] group-hover:text-[#d4f56a]">
                          {r.name}
                        </span>
                      </div>
                      <p className="mt-0.5 line-clamp-1 text-[12px] text-[#989c91]">
                        {r.tagline}
                      </p>
                    </div>
                    <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-white/12 text-[#d4d7cd] group-hover:border-[#d4f56a] group-hover:bg-[#d4f56a] group-hover:text-[#111310]">
                      <ArrowUpRight className="h-4 w-4" />
                    </span>
                  </button>

                  {modalOrExternal.length > 0 && (
                    <div className="flex flex-wrap gap-1.5 border-t border-white/8 bg-[#0f120d] px-3 py-2">
                      {modalOrExternal.map((spot) =>
                        spot.action === 'external' ? (
                          <a
                            key={spot.id}
                            href={spot.url}
                            target="_blank"
                            rel="noreferrer"
                            className="inline-flex items-center gap-1 rounded-full border border-white/10 bg-[#171b15] px-2.5 py-1 text-[11.5px] font-medium text-[#d4d7cd] transition-colors hover:border-[#d4f56a]/60 hover:text-[#d4f56a]"
                          >
                            <span>{spot.label}</span>
                            <ExternalLink className="h-2.5 w-2.5 text-[#d4f56a]" />
                          </a>
                        ) : (
                          <button
                            key={spot.id}
                            type="button"
                            onClick={() => {
                              onJumpRoom(id)
                              onClose()
                              onOpenHotspotModal(spot.modalType)
                            }}
                            className="inline-flex cursor-pointer items-center gap-1.5 rounded-full border border-white/10 bg-[#171b15] px-2.5 py-1 text-[11.5px] font-medium text-[#d4d7cd] transition-colors hover:border-[#d4f56a]/60 hover:text-[#d4f56a]"
                          >
                            {spot.modalType === 'agent-sim' && (
                              <Sparkles className="h-3 w-3 text-[#d4f56a]" />
                            )}
                            <span>{spot.label}</span>
                          </button>
                        ),
                      )}
                    </div>
                  )}
                </div>
              )
            })}
          </div>
        </div>

        {/* Footer CTA */}
        <div className="mt-auto pt-6">
          <div className="rounded-2xl border border-[#d4f56a]/25 bg-[#151912] p-4">
            <div className="flex items-center justify-between gap-3">
              <div className="flex items-center gap-3">
                <img
                  src={brandContact.photoPath}
                  alt={brandContact.brandName}
                  className="h-11 w-11 rounded-full object-cover object-[50%_18%] ring-2 ring-[#d4f56a]/50"
                />
                <div>
                  <div className="text-[14px] font-bold text-[#f3f4ee]">
                    {brandContact.brandName}
                  </div>
                  <div className="font-mono-data text-[10.5px] text-[#989c91]">
                    {hud.availabilityBadge}
                  </div>
                </div>
              </div>
              <button
                type="button"
                onClick={() => {
                  onClose()
                  onOpenContact()
                }}
                className="inline-flex min-h-[40px] shrink-0 cursor-pointer items-center gap-1.5 rounded-full bg-[#d4f56a] px-4 text-[12.5px] font-bold text-[#111310] transition-colors hover:bg-[#c6ea52]"
              >
                <span>{quickIndex.contactBtn}</span>
                <ArrowUpRight className="h-3.5 w-3.5" />
              </button>
            </div>
          </div>
        </div>
      </aside>
    </div>
  )
}
