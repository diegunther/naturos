import { Check } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"

const plans = [
  {
    name: "Basic",
    price: "$9.99",
    description: "Perfect for small educational projects",
    features: ["1 Leafly device", "Basic plant monitoring", "API access", "Email support"],
  },
  {
    name: "Pro",
    price: "$24.99",
    description: "Ideal for schools and small businesses",
    features: ["5 Leafly devices", "Advanced plant analytics", "Full API integration", "Priority support"],
  },
  {
    name: "Enterprise",
    price: "Custom",
    description: "Tailored solutions for large institutions",
    features: ["Unlimited devices", "Custom analytics", "Dedicated API support", "24/7 premium support"],
  },
]

export function PricingSection() {
  return (
    <section className="py-20 bg-background">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-3xl font-bold text-primary-foreground mb-4">Affordable Plant Care Solutions</h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Empower your educational institution or business with cost-effective plant monitoring technology.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {plans.map((plan) => (
            <Card key={plan.name} className="flex flex-col">
              <CardHeader>
                <CardTitle>{plan.name}</CardTitle>
                <CardDescription>{plan.description}</CardDescription>
              </CardHeader>
              <CardContent className="flex-grow">
                <p className="text-4xl font-bold mb-6">{plan.price}</p>
                <ul className="space-y-2">
                  {plan.features.map((feature) => (
                    <li key={feature} className="flex items-center">
                      <Check className="h-5 w-5 text-primary mr-2" />
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>
              </CardContent>
              <CardFooter>
                <Button className="w-full">Get Started</Button>
              </CardFooter>
            </Card>
          ))}
        </div>

        <div className="mt-16 text-center">
          <h3 className="text-2xl font-bold text-primary-foreground mb-4">Why Choose Leafly?</h3>
          <ul className="text-left max-w-2xl mx-auto space-y-4">
            <li className="flex items-start">
              <Check className="h-5 w-5 text-primary mr-2 mt-1" />
              <span>
                <strong>Cost-effective:</strong> Our devices are affordable to manufacture, allowing us to offer
                competitive pricing for educational institutions and businesses.
              </span>
            </li>
            <li className="flex items-start">
              <Check className="h-5 w-5 text-primary mr-2 mt-1" />
              <span>
                <strong>API-driven:</strong> Leverage our robust APIs to integrate plant data into your existing systems
                or create custom applications.
              </span>
            </li>
            <li className="flex items-start">
              <Check className="h-5 w-5 text-primary mr-2 mt-1" />
              <span>
                <strong>Scalable:</strong> Whether you're monitoring a single classroom plant or an entire botanical
                garden, our solution grows with your needs.
              </span>
            </li>
            <li className="flex items-start">
              <Check className="h-5 w-5 text-primary mr-2 mt-1" />
              <span>
                <strong>Educational value:</strong> Enhance STEM learning with real-time plant data and analytics,
                perfect for biology and environmental science classes.
              </span>
            </li>
          </ul>
        </div>
      </div>
    </section>
  )
}
