'use client'

import Link from 'next/link'
import { useEffect, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'

const navItems = [
  { label: 'Works', href: '#work' },
  { label: 'About', href: '#about' },
  { label: 'Contact', href: '#contact' },
]

const overlayVariants = {
  closed: {
    y: '-100%',
    transition: { duration: 0.4, ease: [0.32, 0.72, 0, 1] },
  },
  open: {
    y: 0,
    transition: { duration: 0.4, ease: [0.32, 0.72, 0, 1] },
  },
}

const listVariants = {
  open: {
    transition: { staggerChildren: 0.2, delayChildren: 0.15 },
  },
  closed: {},
}

const itemVariants = {
  closed: { opacity: 0, y: 24 },
  open: { opacity: 1, y: 0, transition: { duration: 0.35, ease: 'easeOut' } },
}

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20)
    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  useEffect(() => {
    if (menuOpen) document.body.style.overflow = 'hidden'
    else document.body.style.overflow = ''
    return () => { document.body.style.overflow = '' }
  }, [menuOpen])

  const closeMenu = () => setMenuOpen(false)

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-[1100] transition-all duration-300 ${
          scrolled
            ? 'bg-pure-white/70 backdrop-blur-md supports-[backdrop-filter]:bg-pure-white/60'
            : 'bg-transparent'
        }`}
      >
        <nav
          className="max-w-[1600px] mx-auto px-[clamp(1.5rem,5vw,4rem)] h-16 flex items-center justify-between"
          aria-label="메인 네비게이션"
        >
          <Link
            href="/"
            className="font-display font-bold text-lg tracking-tight text-current hover:opacity-70 transition-opacity"
          >
            Portfolio
          </Link>

          <button
            type="button"
            onClick={(e) => {
              e.preventDefault()
              e.stopPropagation()
              setMenuOpen(true)
            }}
            className="flex items-center gap-2 font-sans text-xs uppercase tracking-widest text-current/90 hover:text-current transition-colors cursor-pointer relative z-[1] py-3 px-2 min-w-[80px] flex-shrink-0 touch-manipulation select-none"
            aria-label="메뉴 열기"
            aria-expanded={menuOpen}
          >
            <span>MENU</span>
            <HamburgerIcon />
          </button>
        </nav>
      </header>

      <AnimatePresence mode="wait">
        {menuOpen && (
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label="전체 메뉴"
            initial="closed"
            animate="open"
            exit="closed"
            variants={overlayVariants}
            className="fixed inset-0 z-[1200] bg-pure-black text-pure-white flex flex-col origin-top"
            style={{ willChange: 'transform' }}
          >
            <div className="flex items-center justify-between px-[clamp(1.5rem,5vw,4rem)] h-16 flex-shrink-0">
              <span className="font-display font-bold text-lg tracking-tight text-pure-white/60">
                Portfolio
              </span>
              <button
                type="button"
                onClick={closeMenu}
                className="p-2 text-pure-white/80 hover:text-pure-white transition-colors cursor-pointer"
                aria-label="메뉴 닫기"
              >
                <CloseIcon />
              </button>
            </div>

            <nav className="flex-1 flex flex-col justify-center px-[clamp(1.5rem,5vw,4rem)]">
              <motion.ul
                className="flex flex-col gap-4 md:gap-6"
                variants={listVariants}
                initial="closed"
                animate="open"
              >
                {navItems.map(({ label, href }) => (
                  <motion.li key={href} variants={itemVariants}>
                    <Link
                      href={href}
                      onClick={closeMenu}
                      className="font-display font-bold text-5xl sm:text-6xl md:text-7xl lg:text-8xl text-pure-white hover:text-pure-white/80 transition-colors block py-1"
                    >
                      {label}
                    </Link>
                  </motion.li>
                ))}
              </motion.ul>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}

function HamburgerIcon() {
  return (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" aria-hidden className="shrink-0">
      <path d="M2 6h20M2 12h20M2 18h20" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
    </svg>
  )
}

function CloseIcon() {
  return (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" aria-hidden>
      <path d="M18 6L6 18M6 6l12 12" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  )
}
