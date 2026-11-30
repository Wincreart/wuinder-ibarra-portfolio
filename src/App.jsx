import { useState } from 'react'
import Navbar from './components/Navbar'
import HeroBento from './components/HeroBento'
import ExecutivePillars from './components/ExecutivePillars'
import ExperienceSection from './components/ExperienceSection'
import SkillsBento from './components/SkillsBento'
import EducationAndSoftSkills from './components/EducationAndSoftSkills'
import ContactSection from './components/ContactSection'
import { profile } from './data/profileData'

export default function App() {
  const [copiedKey, setCopiedKey] = useState(null)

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
    <div className="lime-sheet">
      <Navbar />
      <main>
        <HeroBento
          onCopyEmail={() => handleCopy(profile.email, 'email')}
          copiedEmail={copiedKey === 'email'}
        />
        <ExecutivePillars />
        <ExperienceSection />
        <SkillsBento />
        <EducationAndSoftSkills />
        <ContactSection onCopy={handleCopy} copiedKey={copiedKey} />
      </main>

      {/* Subtle Toast Notification */}
      {copiedKey && (
        <div
          role="status"
          aria-live="polite"
          className="fixed right-6 bottom-6 z-50 rounded-full bg-[#d4f56a] px-4 py-2.5 text-[13px] font-bold text-[#151613] shadow-xl"
        >
          {copiedKey === 'email' ? 'Correo copiado al portapapeles' : 'Teléfono copiado al portapapeles'}
        </div>
      )}
    </div>
  )
}
