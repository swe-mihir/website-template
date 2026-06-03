import config from "../../../site.config.json"
import { Button } from "@/components/ui/button"

export default function Hero() {
  return (
    <section style={{ backgroundColor: 'var(--primary-light)' }} className="py-28 px-8 text-center">      <h1 className="text-5xl font-extrabold text-gray-900 mb-4">{config.heroText}</h1>
      <p className="text-xl text-gray-500 mb-8 max-w-xl mx-auto">{config.heroSubtext}</p>
      <div className="flex gap-4 justify-center">
        <Button 
          size="lg" 
          style={{ backgroundColor: 'var(--primary)' }}
        >
          {config.ctaText}
        </Button>

        <Button 
          size="lg" 
          variant="outline" 
          style={{ borderColor: 'var(--primary)', color: 'var(--primary)' }}
        >
          Call {config.phone}
        </Button>
      </div>
    </section>
  )
}