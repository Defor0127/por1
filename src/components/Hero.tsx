'use client'

export default function Hero() {
  return (
    <section className="relative w-full min-h-screen flex items-center justify-center overflow-hidden bg-pure-black">
      {/* 풀스크린 비디오/이미지 플레이스홀더 - 고해상도 그라데이션으로 시각적 임팩트 */}
      <div
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 1920 1080'%3E%3Cdefs%3E%3ClinearGradient id='g' x1='0%25' y1='0%25' x2='100%25' y2='100%25'%3E%3Cstop offset='0%25' style='stop-color:%231a1a1a'/%3E%3Cstop offset='50%25' style='stop-color:%230d0d0d'/%3E%3Cstop offset='100%25' style='stop-color:%23000000'/%3E%3C/linearGradient%3E%3C/defs%3E%3Crect width='100%25' height='100%25' fill='url(%23g)'/%3E%3C/svg%3E")`,
        }}
      />
      {/* 실제 사용 시: <video> 또는 <Image>로 교체 */}
      <div className="relative z-10 text-center px-6">
        <h1 className="font-display font-extrabold text-pure-white text-5xl sm:text-6xl md:text-7xl lg:text-8xl xl:text-9xl tracking-tight leading-[0.95] max-w-5xl mx-auto">
          Portfolio
        </h1>
        <p className="font-sans text-pure-white/70 text-sm sm:text-base mt-8 tracking-wide">
          Selected works
        </p>
      </div>
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 text-pure-white/50 text-xs tracking-widest uppercase">
        Scroll
      </div>
    </section>
  )
}
