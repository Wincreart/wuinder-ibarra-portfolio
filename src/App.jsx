import { useCallback, useEffect, useState } from 'react'
import RoomStage from './components/RoomStage'
import StudioHUD from './components/StudioHUD'
import HotspotModal from './components/HotspotModal'
import QuickIndexDrawer from './components/QuickIndexDrawer'
import { roomOrder, studioContent } from './data/studioData'

function getInitialRoom() {
  try {
    const hash = window.location.hash.replace('#', '').toLowerCase()
    if (roomOrder.includes(hash)) return hash
  } catch {
    // ignore
  }
  return 'residence'
}

export default function App() {
  const [lang, setLang] = useState(() => {
    try {
      return localStorage.getItem('studio_lang') === 'en' ? 'en' : 'es'
    } catch {
      return 'es'
    }
  })
  const [currentRoomId, setCurrentRoomId] = useState(getInitialRoom)
  const [activeModal, setActiveModal] = useState(null)
  const [indexOpen, setIndexOpen] = useState(false)
  const [copiedKey, setCopiedKey] = useState(null)

  const content = studioContent[lang]
  const currentRoom = content.rooms[currentRoomId] || content.rooms.residence

  useEffect(() => {
    document.documentElement.lang = lang
    document.title = content.metaTitle
    try {
      localStorage.setItem('studio_lang', lang)
    } catch {
      // ignore
    }
  }, [lang, content.metaTitle])

  const selectRoom = useCallback((roomId) => {
    if (!roomOrder.includes(roomId)) return
    setCurrentRoomId(roomId)
    try {
      window.history.replaceState(null, '', `#${roomId}`)
    } catch {
      // ignore
    }
  }, [])

  const prevRoom = useCallback(() => {
    const idx = roomOrder.indexOf(currentRoomId)
    const nextIdx = (idx - 1 + roomOrder.length) % roomOrder.length
    selectRoom(roomOrder[nextIdx])
  }, [currentRoomId, selectRoom])

  const nextRoom = useCallback(() => {
    const idx = roomOrder.indexOf(currentRoomId)
    const nextIdx = (idx + 1) % roomOrder.length
    selectRoom(roomOrder[nextIdx])
  }, [currentRoomId, selectRoom])

  // Keyboard shortcuts: Escape closes modals/drawer; Left/Right arrows walk rooms
  useEffect(() => {
    const onKeyDown = (e) => {
      if (e.key === 'Escape') {
        if (activeModal) setActiveModal(null)
        else if (indexOpen) setIndexOpen(false)
        return
      }
      if (activeModal || indexOpen) return
      if (e.key === 'ArrowRight') nextRoom()
      if (e.key === 'ArrowLeft') prevRoom()
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [activeModal, indexOpen, nextRoom, prevRoom])

  const handleTriggerHotspot = (spot) => {
    if (spot.action === 'navigate' && spot.targetRoom) {
      selectRoom(spot.targetRoom)
    } else if (spot.action === 'modal' && spot.modalType) {
      setActiveModal(spot.modalType)
    } else if (spot.action === 'external' && spot.url) {
      window.open(spot.url, '_blank', 'noopener,noreferrer')
    }
  }

  const handleCopy = async (text, key) => {
    try {
      await navigator.clipboard.writeText(text)
    } catch {
      // ignore
    }
    setCopiedKey(key)
    setTimeout(() => setCopiedKey(null), 2200)
  }

  return (
    <div className="studio-viewport">
      {/* 3D Interactive Architectural Space */}
      <RoomStage room={currentRoom} onTriggerHotspot={handleTriggerHotspot} />

      {/* Minimalist Top Floating HUD (No bottom dock) */}
      <StudioHUD
        lang={lang}
        onChangeLang={setLang}
        hud={content.hud}
        rooms={content.rooms}
        currentRoomId={currentRoom.id}
        onSelectRoom={selectRoom}
        onOpenIndex={() => setIndexOpen(true)}
        onOpenContact={() => setActiveModal('contact')}
      />

      {/* Interactive Hotspot Modals */}
      <HotspotModal
        modalType={activeModal}
        modals={content.modals}
        hud={content.hud}
        onClose={() => setActiveModal(null)}
        onNavigateRoom={selectRoom}
        onSwitchModal={setActiveModal}
        onCopy={handleCopy}
        copiedKey={copiedKey}
      />

      {/* Full 7-Space Directory Drawer */}
      <QuickIndexDrawer
        open={indexOpen}
        onClose={() => setIndexOpen(false)}
        quickIndex={content.quickIndex}
        rooms={content.rooms}
        currentRoomId={currentRoom.id}
        onJumpRoom={selectRoom}
        onOpenHotspotModal={setActiveModal}
        onOpenContact={() => setActiveModal('contact')}
        hud={content.hud}
      />

      {/* Copy Feedback Toast */}
      {copiedKey && (
        <div
          role="status"
          aria-live="polite"
          className="fixed right-5 bottom-6 z-[60] rounded-full bg-[#d4f56a] px-4 py-2 text-[12.5px] font-bold text-[#111310] shadow-xl"
        >
          {copiedKey === 'email' ? content.hud.emailCopied : content.hud.phoneCopied}
        </div>
      )}
    </div>
  )
}
