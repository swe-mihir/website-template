import config from "../../../site.config.json"
import { Button } from "@/components/ui/button"

export default function Contact() {
  return (
    <section style={{ backgroundColor: 'var(--primary)' }} className="py-20 px-8 text-white text-center">      <h2 className="text-3xl font-bold mb-4">Ready to get started?</h2>
      <p className="text-blue-100 mb-8">Call us or send an email — we respond within the hour.</p>
      <div className="flex gap-4 justify-center flex-wrap">
        <Button size="lg" variant="secondary">📞 {config.phone}</Button>
        <Button size="lg" variant="outline" className="text-white border-white hover:bg-blue-500">
          ✉️ {config.email}
        </Button>
      </div>
    </section>
  )
}