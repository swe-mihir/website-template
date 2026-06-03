import config from "../../../site.config.json"
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card"

export default function Services() {
  return (
    <section id="services" className="py-20 px-8 bg-white">
      <h2 style={{ color: 'var(--primary)' }} className="text-3xl font-bold text-center mb-12">What We Do</h2>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-5xl mx-auto">
        {config.services.map((service, index) => (
          <Card key={index} className="hover:shadow-lg transition-shadow">
            <CardHeader>
              <CardTitle style={{ color: 'var(--primary)' }}>{service.title}</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-gray-500">{service.description}</p>
            </CardContent>
          </Card>
        ))}
      </div>
    </section>
  )
}