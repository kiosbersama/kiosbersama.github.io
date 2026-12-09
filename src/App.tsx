import { Navbar } from './components/layout/Navbar'
import { Footer } from './components/layout/Footer'
import { HeroSection } from './components/sections/HeroSection'
import { ProductSuiteSection } from './components/sections/ProductSuiteSection'
import { UnifiedCommerceSection } from './components/sections/UnifiedCommerceSection'
import { BenefitsSection } from './components/sections/BenefitsSection'
import { OpenSourceSection } from './components/sections/OpenSourceSection'
import { DeploymentSection } from './components/sections/DeploymentSection'
import { FAQSection } from './components/sections/FAQSection'
import { FinalCTASection } from './components/sections/FinalCTASection'
import { Chatbot } from './components/chat/Chatbot'

export default function App() {
  return (
    <>
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-lg focus:bg-white focus:px-4 focus:py-2 focus:font-semibold"
      >
        Lewati ke konten
      </a>
      <Navbar />
      <main id="main">
        <HeroSection />
        <ProductSuiteSection />
        <UnifiedCommerceSection />
        <BenefitsSection />
        <OpenSourceSection />
        <DeploymentSection />
        <FAQSection />
        <FinalCTASection />
      </main>
      <Footer />
      <Chatbot />
    </>
  )
}
