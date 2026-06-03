import config from "../../../site.config.json"
import Link from "next/link"
import { Separator } from "@/components/ui/separator"

export default function Footer() {
  return (
    <footer className="bg-gray-900 text-gray-400 px-8 pt-16 pb-8">

      {/* Main footer content */}
      <div className="max-w-5xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-12 mb-12">

        {/* Left — Brand */}
        <div>
          <span className="text-white text-xl font-bold">{config.businessName}</span>
          <p className="mt-3 text-sm leading-relaxed">{config.footer.tagline}</p>
        </div>

        {/* Middle — Nav Links */}
        <div>
          <h3 className="text-white font-semibold mb-4">Quick Links</h3>
          <ul className="flex flex-col gap-2">
            {config.footer.links.map((link, index) => (
              <li key={index}>
                <Link href={link.href} className="text-sm nav-link-light transition-colors">
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        {/* Right — Contact */}
        <div>
          <h3 className="text-white font-semibold mb-4">Contact Us</h3>
          <ul className="flex flex-col gap-2 text-sm">
            <li>📞 {config.phone}</li>
            <li>✉️ {config.email}</li>
            <li>📍 {config.contact.address}</li>
          </ul>
        </div>

      </div>

      <Separator className="bg-gray-700 mb-6" />

      {/* Bottom copyright bar */}
      <div className="max-w-5xl mx-auto flex flex-col md:flex-row justify-between items-center gap-2 text-xs">
        <p>© {config.footer.copyrightYear} {config.businessName}. All rights reserved.</p>
        <p>Built with ❤️ by Your fyfsBiz</p>
      </div>
    </footer>
  )
}