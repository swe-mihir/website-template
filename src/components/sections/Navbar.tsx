"use client"
import config from "../../../site.config.json"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { useState } from "react"
import { Menu, X } from "lucide-react"

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false)
  const links = [
    { label: "Home", href: "/" },
    { label: "About", href: "/about" },
    // { label: "Services", href: "/" },
    { label: "Contact", href: "/contact" },
  ]
  return (
    <nav className="bg-white border-b sticky top-0 z-50 shadow-sm">
      <div className="flex items-center justify-between px-6 py-4">
        <span className="text-xl font-bold" style={{ color: 'var(--brand-primary)' }}>
          {config.businessName}
        </span>
        <div className="hidden lg:flex items-center gap-6">
          {links.map((link) => (
            <Link key={link.href} href={link.href} className="text-sm text-gray-600 nav-link transition-colors">
              {link.label}
            </Link>
          ))}
        </div>
        <div className="flex items-center gap-3">
          <Button size="sm" className="shrink-0" style={{ backgroundColor: 'var(--brand-primary)' }} onClick={() => console.log("Action")}>
            {config.ctaText}
          </Button>
          <button
            type="button"
            aria-label="Toggle menu"
            className="lg:hidden p-2 rounded-md text-gray-600 hover:bg-gray-100"
            onClick={() => setMenuOpen(!menuOpen)}
          >
            {menuOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </div>
      {menuOpen && (
        <div className="lg:hidden border-t bg-white px-6 py-4 flex flex-col gap-4">
          {links.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="text-sm text-gray-700 py-1 nav-link transition-colors"
              onClick={() => setMenuOpen(false)}
            >
              {link.label}
            </Link>
          ))}
        </div>
      )}
    </nav>
  )
}

