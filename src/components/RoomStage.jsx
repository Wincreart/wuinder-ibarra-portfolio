import { useEffect, useRef } from 'react'
import { ArrowRight, Sparkles } from 'lucide-react'
import { roomImages, roomOrder } from '../data/studioData'

function HotspotMarker({ spot, onTrigger }) {
  const isNav = spot.action === 'navigate'

  // Smart horizontal alignment so labels near left/right edges never get clipped
  const labelPositionClass =
    spot.x < 22
      ? 'left-0 translate-x-0'
      : spot.x > 78
        ? 'right-0 translate-x-0'
        : 'left-1/2 -translate-x-1/2'

  return (
    <div
      style={{ left: `${spot.x}%`, top: `${spot.y}%` }}
      className="group absolute z-20 -translate-x-1/2 -translate-y-1/2"
    >
      <button
        type="button"
        onClick={() => onTrigger(spot)}
        aria-label={`${spot.label} (${spot.tag})`}
        className="relative flex h-12 w-12 cursor-pointer items-center justify-center rounded-full focus-visible:outline-2 focus-visible:outline-[#d4f56a]"
      >
        {/* Expanding pulse ring */}
        <span
          aria-hidden="true"
          className="hotspot-ring pointer-events-none absolute h-7 w-7 rounded-full border border-[#d4f56a]/80 bg-[#d4f56a]/20"
        />

        {/* Core tactile node */}
        {isNav ? (
          <span className="relative flex h-10 w-10 items-center justify-center rounded-full border border-[#d4f56a] bg-[#d4f56a] text-[#111310] shadow-[0_0_28px_rgba(212,245,106,0.65)] transition-transform duration-200 group-hover:scale-110">
            <ArrowRight className="h-4 w-4 stroke-[2.6] transition-transform duration-200 group-hover:translate-x-0.5" />
          </span>
        ) : (
          <span className="relative flex h-7 w-7 items-center justify-center rounded-full border-2 border-[#d4f56a] bg-[#10120f]/80 shadow-[0_0_22px_rgba(212,245,106,0.55)] backdrop-blur-sm transition-all duration-200 group-hover:scale-115 group-hover:bg-[#d4f56a]">
            <span className="h-2.5 w-2.5 rounded-full bg-[#d4f56a] transition-colors group-hover:bg-[#10120f]" />
          </span>
        )}

        {/* Floating architectural label pill */}
        <span
          className={`pointer-events-none absolute top-[calc(100%+6px)] ${labelPositionClass} flex items-center gap-2 whitespace-nowrap rounded-full border border-[#d4f56a]/35 bg-[#0c0e0b]/88 px-3.5 py-1.5 text-left shadow-[0_12px_32px_rgba(0,0,0,0.6)] backdrop-blur-md transition-all duration-200 group-hover:-translate-y-0.5 group-hover:border-[#d4f56a] group-hover:bg-[#11140f]`}
        >
          {spot.modalType === 'agent-sim' && (
            <Sparkles className="h-3 w-3 shrink-0 text-[#d4f56a]" />
          )}
          <span className="font-mono-data hidden text-[10px] font-semibold tracking-wider text-[#d4f56a] uppercase sm:inline">
            {spot.tag}
          </span>
          <span className="hidden h-3 w-px bg-white/15 sm:inline-block" />
          <span className="text-[12.5px] font-semibold tracking-tight text-[#f3f4ee]">
            {spot.label}
          </span>
        </span>
      </button>
    </div>
  )
}

export default function RoomStage({ room, onTriggerHotspot }) {
  const desktopCanvasRef = useRef(null)
  const mobileScrollerRef = useRef(null)
  const mouseTargetRef = useRef({ x: 0, y: 0 })
  const mouseCurrentRef = useRef({ x: 0, y: 0 })

  // Preload all 4 room renders once for instant zero-flicker room transitions
  useEffect(() => {
    roomOrder.forEach((id) => {
      const img = new Image()
      img.src = roomImages[id]
    })
  }, [])

  // Center the horizontal mobile pan whenever the active room changes
  useEffect(() => {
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
  }, [room.id])

  // Smooth GPU-accelerated mouse parallax on desktop
  useEffect(() => {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (reduced) return

    let rafId = 0

    const onMouseMove = (e) => {
      const nx = (e.clientX / window.innerWidth - 0.5) * 2 // -1 to 1
      const ny = (e.clientY / window.innerHeight - 0.5) * 2
      mouseTargetRef.current = { x: -nx * 1.8, y: -ny * 1.4 } // subtle % pan
    }

    const animate = () => {
      const cur = mouseCurrentRef.current
      const tgt = mouseTargetRef.current
      cur.x += (tgt.x - cur.x) * 0.08
      cur.y += (tgt.y - cur.y) * 0.08

      if (desktopCanvasRef.current) {
        desktopCanvasRef.current.style.transform = `translate3d(calc(-50% + ${cur.x.toFixed(3)}%), calc(-50% + ${cur.y.toFixed(3)}%), 0)`
      }
      rafId = requestAnimationFrame(animate)
    }

    window.addEventListener('mousemove', onMouseMove, { passive: true })
    rafId = requestAnimationFrame(animate)

    return () => {
      window.removeEventListener('mousemove', onMouseMove)
      cancelAnimationFrame(rafId)
    }
  }, [])

  const imageSrc = roomImages[room.id]

  return (
    <div key={room.id} className="room-enter relative h-full w-full">
      {/* DESKTOP / TABLET LANDSCAPE STAGE (locked 16:9 canvas + smooth mouse parallax) */}
      <div className="hidden h-full w-full md:block">
        <div
          ref={desktopCanvasRef}
          style={{ transform: 'translate3d(-50%, -50%, 0)' }}
          className="room-canvas-desktop"
        >
          <img
            src={imageSrc}
            alt={room.name}
            draggable="false"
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

      {/* MOBILE STAGE (smooth horizontal touch-pan inside exact 16:9 room) */}
      <div
        ref={mobileScrollerRef}
        className="room-scroller flex h-full w-full overflow-x-auto overflow-y-hidden md:hidden"
      >
        <div className="room-canvas-mobile">
          <img
            src={imageSrc}
            alt={room.name}
            draggable="false"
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

      {/* Subtle architectural vignette so HUD pills stay legible */}
      <div className="room-vignette" aria-hidden="true" />
    </div>
  )
}
