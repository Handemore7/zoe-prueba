"use client"
import Link from "next/link"
import { usePathname } from "next/navigation"
import Image from "next/image"
import zoeLogo from '@/public/assets/zoe-logo.png'
import '@/components/NavBar/navbar.css'

export default function Navbar() {
  const pathname = usePathname()

  // Don't render navbar on the home page
  if (pathname === "/") return null

  return (
    <nav className="site-nav">
      <div className="site-nav__inner">
        <div className="site-nav__brand">
          <Link href="/">
            <Image src={zoeLogo} alt="Zoe Logo" className="site-nav__brand__logo" />
          </Link>
        </div>
        <Link href="/list">
          <p className="site-nav__advisors" >ADVISORS</p>
        </Link>
      </div>
    </nav>
  )
}
