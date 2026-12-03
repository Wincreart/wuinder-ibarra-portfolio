import { useEffect, useState } from 'react'
import Navbar from './components/Navbar'
import HeroBento from './components/HeroBento'
import ExecutivePillars from './components/ExecutivePillars'
import ExperienceSection from './components/ExperienceSection'
import SkillsBento from './components/SkillsBento'
import EducationAndSoftSkills from './components/EducationAndSoftSkills'
import ContactSection from './components/ContactSection'
import { portfolioContent } from './data/profileData'

export default function App() {
  const [lang, setLang] = useState(() => {
    try {
      return localStorage.getItem('portfolio_lang') === 'en' ? 'en' : 'es'
    } catch {
      return 'es'
    }
  })
  const [copiedKey, setCopiedKey] = useState(null)

  const content = portfolioContent[lang]

  useEffect(() => {
    document.documentElement.lang = lang
    document.title = content.metaTitle
    try {
      localStorage.setItem('portfolio_lang', lang)
    } catch {
      // ignore storage restrictions
    }
  }, [lang, content.metaTitle])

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
      <Navbar
        lang={lang}
        onChangeLang={setLang}
        nav={content.nav}
        profile={content.profile}
      />
      <main>
        <HeroBento
          profile={content.profile}
          onCopyEmail={() => handleCopy(content.profile.email, 'email')}
          copiedEmail={copiedKey === 'email'}
        />
        <ExecutivePillars
          lang={lang}
          profile={content.profile}
          section={content.pillarsSection}
          specialties={content.specialties}
          statsBand={content.statsBand}
        />
        <ExperienceSection
          section={content.experienceSection}
          experiences={content.experiences}
        />
        <SkillsBento
          section={content.skillsSection}
          techStack={content.techStack}
          education={content.education}
          complementaryCourses={content.complementaryCourses}
        />
        <EducationAndSoftSkills
          section={content.faqSection}
          faqs={content.faqs}
        />
        <ContactSection
          profile={content.profile}
          nav={content.nav}
          section={content.contactSection}
          onCopy={handleCopy}
          copiedKey={copiedKey}
        />
      </main>

      {/* Subtle Toast Notification */}
      {copiedKey && (
        <div
          role="status"
          aria-live="polite"
          className="fixed right-6 bottom-6 z-50 rounded-full bg-[#d4f56a] px-4 py-2.5 text-[13px] font-bold text-[#151613] shadow-xl"
        >
          {copiedKey === 'email' ? content.toasts.email : content.toasts.phone}
        </div>
      )}
    </div>
  )
}
