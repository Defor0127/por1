import Hero from '@/components/Hero'
import Section from '@/components/Section'
import SectionTitle from '@/components/SectionTitle'
import WorkGrid from '@/components/WorkGrid'
import Contact from '@/components/Contact'

export default function Home() {
  return (
    <main className="min-h-screen w-full">
      <Hero />

      {/* 섹션 간 여백을 매우 넓게 - 시각적 압도감 */}
      <Section id="about" variant="light">
        <SectionTitle
          title="About"
          subtitle="시각과 타이포그래피로 브랜드와 디지털 경험을 만듭니다."
        />
        <div className="max-w-2xl">
          <p className="font-sans text-sm sm:text-base leading-relaxed text-current/80">
            넓은 여백과 타이포그래피를 통해 공간을 나누고,
            필요한 것만 담는 작업을 지향합니다.
          </p>
        </div>
      </Section>

      <Section id="work" variant="dark">
        <SectionTitle
          title="Work"
          subtitle="최근 작업"
        />
        <WorkGrid />
      </Section>

      <Section id="contact" variant="light">
        <SectionTitle title="Contact" />
        <Contact />
      </Section>

      <footer className="w-full py-12 px-[clamp(1.5rem,5vw,4rem)] bg-pure-white text-pure-black">
        <div className="max-w-[1600px] mx-auto font-sans text-xs text-current/50">
          © {new Date().getFullYear()} Portfolio. All rights reserved.
        </div>
      </footer>
    </main>
  )
}
