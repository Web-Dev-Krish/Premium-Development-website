import { ChatProvider } from "./lib/chat"
import Nav from "./components/Nav"
import Hero from "./components/Hero"
import { LogoMarquee, Metrics } from "./components/LogoMarquee"
import Services from "./components/Services"
import HowItWorks from "./components/HowItWorks"
import Calculator from "./components/Calculator"
import FAQ from "./components/FAQ"
import CTA from "./components/CTA"
import Footer from "./components/Footer"
import ChatWidget from "./components/ChatWidget"
import ShareTooltip from "./components/ShareTooltip"

export default function App() {
  return (
    <ChatProvider>
      <div className="grain relative min-h-screen bg-paper text-ink antialiased">
        <Nav />
        <main>
          <Hero />
          <LogoMarquee />
          <Services />
          <Metrics />
          <HowItWorks />
          <Calculator />
          <FAQ />
          <CTA />
        </main>
        <Footer />
        <ShareTooltip />
        <ChatWidget />
      </div>
    </ChatProvider>
  )
}
