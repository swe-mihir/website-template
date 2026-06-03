import config from "../../../site.config.json"
import Navbar from "@/components/sections/Navbar"
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card"

export default function AboutPage() {
  return (
    <main>
      <section className="py-20 px-8 max-w-5xl mx-auto">
        <h1 style={{ color: 'var(--primary)' }} className="text-4xl font-bold mb-6">{config.about.heading}</h1>
        <p className="text-lg text-gray-500 mb-16 max-w-2xl">{config.about.story}</p>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {config.about.values.map((item, index) => (
            <Card key={index}>
              <CardHeader>
                <CardTitle style={{ color: 'var(--primary)' }}>{item.title}</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-gray-500">{item.description}</p>
              </CardContent>
            </Card>
          ))}
        </div>
      </section>
    </main>
  )
}