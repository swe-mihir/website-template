import config from "../../../site.config.json"
import Navbar from "@/components/sections/Navbar"
import { Button } from "@/components/ui/button"

export default function ContactPage() {
  return (
    <main>
      <section className="py-20 px-8 max-w-2xl mx-auto text-center">
        <h1 style={{ color: 'var(--primary)' }} className="text-4xl font-bold mb-4">{config.contact.heading}</h1>
        <p className="text-lg text-gray-500 mb-12">{config.contact.subheading}</p>

        <div className="flex flex-col gap-4 items-center">
          <p className="text-gray-700">📍 {config.contact.address}</p>

          <Button size="lg" style={{ backgroundColor: 'var(--primary)' }}>
            📞 {config.contact.phone}
          </Button>

          <Button size="lg" variant="outline" style={{ borderColor: 'var(--primary)', color: 'var(--primary)' }}>
            ✉️ {config.contact.email}
          </Button>
        </div>
      </section>
    </main>
  )
}