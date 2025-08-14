import { Navbar } from "@/components/navbar"
import { HeroSection } from "@/components/hero-section"
import { WaitlistSection } from "@/components/waitlist-section"
import { ProposalSection } from "@/components/proposal-section"
import { VotingSection } from "@/components/voting-section"
import { RulesSection } from "@/components/rules-section"
import { MessagingSection } from "@/components/messaging-section"
import { Footer } from "@/components/footer"

export default function HomePage() {
  return (
    <div className="min-h-screen bg-white">
      <Navbar />
      <main>
        <HeroSection />
        <WaitlistSection />
        <ProposalSection />
        <VotingSection />
        <RulesSection />
        <MessagingSection />
      </main>
      <Footer />
    </div>
  )
}
