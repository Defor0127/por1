import { ReactNode } from 'react'

interface SectionProps {
  children: ReactNode
  id?: string
  className?: string
  /** 흰 배경 / 검정 배경 토글 (대비용) */
  variant?: 'light' | 'dark'
}

export default function Section({ children, id, className = '', variant = 'light' }: SectionProps) {
  const bg = variant === 'dark' ? 'bg-pure-black text-pure-white' : 'bg-pure-white text-pure-black dark:bg-pure-black dark:text-pure-white'
  return (
    <section
      id={id}
      className={`w-full py-section px-[clamp(1.5rem,5vw,4rem)] ${bg} ${className}`}
    >
      <div className="max-w-[1600px] mx-auto">
        {children}
      </div>
    </section>
  )
}
