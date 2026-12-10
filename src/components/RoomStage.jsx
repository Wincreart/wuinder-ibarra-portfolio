import { useEffect, useRef, useState } from 'react'
import { ArrowRight, ExternalLink } from 'lucide-react'
import { roomImages, roomMobileImages, roomOrder } from '../data/studioData'

function HotspotMarker({ spot, onTrigger, useMobileCoords = false }) {
  const isPortal = Boolean(spot.portal)
  const isExternal = spot.action === 'external'
  const posX = useMobileCoords && spot.mobileX != null ? spot.mobileX : spot.x
  const posY = useMobileCoords && spot.mobileY != null ? spot.mobileY : spot.y

  // Smart horizontal alignment so hover labels near left/right edges never clip
  const labelPositionClass =
    posX < 20
      ? 'left-0 translate-x-0'
      : posX > 80
        ? 'right-0 translate-x-0'
        : 'left-1/2 -translate-x-1/2'

  return (
    <div
      style={{ left: `${posX}%`, top: `${posY}%` }}
      className="group absolute z-20 -translate-x-1/2 -translate-y-1/2"
    >
      <button
        type="button"
        onClick={() => onTrigger(spot)}
        aria-label={spot.label}
        className="relative flex h-11 w-11 cursor-pointer items-center justify-center rounded-full focus-visible:outline-2 focus-visible:outline-[#d4f56a] sm:h-12 sm:w-12"
      >
        {/* Expanding pulse ring */}
        <span
          aria-hidden="true"
          className="hotspot-ring pointer-events-none absolute h-6 w-6 rounded-full border border-[#d4f56a]/80 bg-[#d4f56a]/20 sm:h-7 sm:w-7"
        />

        {/* Core tactile node */}
        {isPortal ? (
          <span className="relative flex h-8 w-8 items-center justify-center rounded-full border border-[#d4f56a] bg-[#d4f56a] text-[#111310] shadow-[0_0_24px_rgba(212,245,106,0.65)] transition-transform duration-200 group-hover:scale-110 sm:h-9 sm:w-9">
            <ArrowRight className="h-4 w-4 stroke-[2.6] transition-transform duration-200 group-hover:translate-x-0.5" />
          </span>
        ) : (
          <span className="relative flex h-6 w-6 items-center justify-center rounded-full border-2 border-[#d4f56a] bg-[#10120f]/80 shadow-[0_0_20px_rgba(212,245,106,0.55)] backdrop-blur-sm transition-all duration-200 group-hover:scale-115 group-hover:bg-[#d4f56a] sm:h-7 sm:w-7">
            {isExternal ? (
              <ExternalLink className="h-3 w-3 text-[#d4f56a] transition-colors group-hover:text-[#10120f]" />
            ) : (
              <span className="h-2 w-2 rounded-full bg-[#d4f56a] transition-colors group-hover:bg-[#10120f] sm:h-2.5 sm:w-2.5" />
            )}
          </span>
        )}

        {/* Minimal word-only label: hidden at rest, revealed cleanly ONLY on hover / focus */}
        <span
          className={`pointer-events-none absolute top-[calc(100%+6px)] ${labelPositionClass} whitespace-nowrap rounded-full border border-[#d4f56a]/45 bg-[#0b0d0a]/90 px-3.5 py-1.5 text-[12px] font-semibold tracking-tight text-[#f3f4ee] opacity-0 translate-y-1.5 scale-95 shadow-[0_10px_28px_rgba(0,0,0,0.65)] backdrop-blur-md transition-all duration-200 group-hover:translate-y-0 group-hover:scale-100 group-hover:opacity-100 group-focus-visible:translate-y-0 group-focus-visible:scale-100 group-focus-visible:opacity-100 sm:text-[12.5px]`}
        >
          {spot.label}
        </span>
      </button>
    </div>
  )
}

function useIsPortrait() {
  const [isPortrait, setIsPortrait] = useState(() =>
    typeof window !== 'undefined'
      ? window.matchMedia('(max-aspect-ratio: 1/1)').matches
      : false,
  )

  useEffect(() => {
    const mq = window.matchMedia('(max-aspect-ratio: 1/1)')
    const onChange = (e) => setIsPortrait(e.matches)
    setIsPortrait(mq.matches)
    mq.addEventListener('change', onChange)
    return () => mq.removeEventListener('change', onChange)
  }, [])

  return isPortrait
}

export default function RoomStage({ room, onTriggerHotspot }) {
  const mobileScrollerRef = useRef(null)
  const isPortrait = useIsPortrait()

  const desktopImageSrc = roomImages[room.id]
  const mobilePortraitSrc = roomMobileImages[room.id] || null
  const showDedicatedPortrait = isPortrait && Boolean(mobilePortraitSrc)

  // Viewport-aware idle preloading: ONLY preloads the orientation actually in use
  useEffect(() => {
    const preload = () => {
      roomOrder.forEach((id) => {
        const src = isPortrait
          ? roomMobileImages[id] || roomImages[id]
          : roomImages[id]
        const img = new Image()
        img.decoding = 'async'
        img.src = src
      })
    }

    if ('requestIdleCallback' in window) {
      const id = window.requestIdleCallback(preload, { timeout: 1800 })
      return () => window.cancelIdleCallback(id)
    }
    const t = setTimeout(preload, 400)
    return () => clearTimeout(t)
  }, [isPortrait])

  // Center horizontal pan only for portrait fallback rooms without a dedicated mobile image yet
  useEffect(() => {
    if (!isPortrait || showDedicatedPortrait) return
    const scroller = mobileScrollerRef.current
    if (!scroller) return
    const center = () => {
      const maxScroll = scroller.scrollWidth - scroller.clientWidth
      if (maxScroll > 0) {
        scroller.scrollLeft = maxScroll / 2
      }
    }
    center()
    const t = setTimeout(center, 60)
    return () => clearTimeout(t)
  }, [room.id, isPortrait, showDedicatedPortrait])

  return (
    <div key={room.id} className="room-enter relative h-full w-full overflow-hidden">
      {!isPortrait ? (
        /* LANDSCAPE / DESKTOP STAGE (16:9 intact, zero cropping) */
        <div className="relative flex h-full w-full items-center justify-center">
          <img
            src={desktopImageSrc}
            alt=""
            aria-hidden="true"
            draggable="false"
            className="pointer-events-none absolute inset-0 h-full w-full scale-110 select-none object-cover opacity-55 blur-2xl saturate-125"
          />

          <div className="room-canvas-desktop z-10">
            <img
              src={desktopImageSrc}
              alt={room.name}
              draggable="false"
              decoding="async"
              fetchPriority="high"
              className="h-full w-full select-none object-contain"
            />
            {room.hotspots.map((spot) => (
              <HotspotMarker
                key={spot.id}
                spot={spot}
                onTrigger={onTriggerHotspot}
              />
            ))}
          </div>
        </div>
      ) : showDedicatedPortrait ? (
        /* PORTRAIT / MOBILE STAGE (9:16 intact, zero cropping, zero horizontal scroll) */
        <div className="relative flex h-full w-full items-center justify-center">
          <img
            src={mobilePortraitSrc}
            alt=""
            aria-hidden="true"
            draggable="false"
            className="pointer-events-none absolute inset-0 h-full w-full scale-110 select-none object-cover opacity-60 blur-2xl saturate-125"
          />

          <div className="room-canvas-mobile-portrait z-10">
            <img
              src={mobilePortraitSrc}
              alt={room.name}
              draggable="false"
              decoding="async"
              fetchPriority="high"
              className="h-full w-full select-none object-contain"
            />
            {room.hotspots.map((spot) => (
              <HotspotMarker
                key={spot.id}
                spot={spot}
                onTrigger={onTriggerHotspot}
                useMobileCoords
              />
            ))}
          </div>
        </div>
      ) : (
        /* Temporary portrait fallback for rooms not yet given a dedicated mobile image */
        <div
          ref={mobileScrollerRef}
          className="room-scroller flex h-full w-full overflow-x-auto overflow-y-hidden"
        >
          <div className="room-canvas-mobile">
            <img
              src={desktopImageSrc}
              alt={room.name}
              draggable="false"
              decoding="async"
              fetchPriority="high"
              className="h-full w-full select-none object-cover"
            />
            {room.hotspots.map((spot) => (
              <HotspotMarker
                key={spot.id}
                spot={spot}
                onTrigger={onTriggerHotspot}
              />
            ))}
          </div>
        </div>
      )}

      {/* Subtle architectural top vignette for HUD legibility */}
      <div className="room-vignette" aria-hidden="true" />
    </div>
  )
}
