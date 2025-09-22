"use client"

import { useState } from "react"
import { useRouter } from "next/navigation"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import {
  Building2,
  Users,
  Clock,
  ArrowRight,
  MapPin,
  Phone,
  BarChart3,
  Shield,
  Zap,
  Star,
  Menu,
  X,
  Check,
  Sparkles,
  TrendingUp,
  Globe,
} from "lucide-react"
import { useTenantStore } from "@/lib/tenant-store"

export default function LandingPage() {
  const router = useRouter()
  const { institutions } = useTenantStore()
  const [selectedType, setSelectedType] = useState<string | null>(null)
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)

  const handleStartTrial = () => {
    router.push("/auth/signup")
  }

  const handleLogin = () => {
    router.push("/auth/login")
  }

  const institutionTypes = [
    { type: "bank", label: "Banks", icon: Building2, color: "bg-blue-100 text-blue-800" },
    { type: "hospital", label: "Hospitals", icon: Users, color: "bg-green-100 text-green-800" },
    { type: "government", label: "Government", icon: Clock, color: "bg-red-100 text-red-800" },
    { type: "retail", label: "Retail", icon: ArrowRight, color: "bg-purple-100 text-purple-800" },
  ]

  const filteredInstitutions = selectedType ? institutions.filter((inst) => inst.type === selectedType) : institutions

  const handleInstitutionSelect = (institutionId: string) => {
    router.push(`/${institutionId}`)
  }

  const features = [
    {
      icon: BarChart3,
      title: "Real-time Analytics",
      description:
        "Monitor queue performance, wait times, and customer satisfaction with comprehensive dashboards and AI-powered insights.",
    },
    {
      icon: Shield,
      title: "Enterprise Security",
      description:
        "Bank-grade security with multi-tenant architecture ensuring complete data isolation and GDPR compliance.",
    },
    {
      icon: Zap,
      title: "Smart Notifications",
      description:
        "AI-powered notifications via SMS, email, and push notifications that predict optimal arrival times.",
    },
    {
      icon: Globe,
      title: "Multi-Channel Access",
      description:
        "Seamless experience across mobile apps, web portals, and in-location kiosks with unified queue management.",
    },
    {
      icon: TrendingUp,
      title: "Predictive Analytics",
      description: "Machine learning algorithms that forecast peak times and optimize staff allocation automatically.",
    },
    {
      icon: Sparkles,
      title: "White-Label Solution",
      description:
        "Fully customizable branding and interface that matches your institution's identity and requirements.",
    },
  ]

  const benefits = [
    { stat: "85%", label: "Reduction in perceived wait time" },
    { stat: "60%", label: "Increase in customer satisfaction" },
    { stat: "45%", label: "Improvement in staff efficiency" },
    { stat: "70%", label: "Decrease in customer complaints" },
  ]

  const testimonials = [
    {
      quote:
        "Zentry's AI-powered queue management transformed our customer experience. Wait times feel shorter and our NPS score increased by 40 points.",
      author: "Sarah Johnson",
      role: "Digital Transformation Director",
      company: "First National Bank",
    },
    {
      quote:
        "The predictive analytics helped us reduce staffing costs by 30% while improving patient satisfaction. ROI was achieved in just 3 months.",
      author: "Dr. Michael Chen",
      role: "Chief Operations Officer",
      company: "Metropolitan Medical Center",
    },
    {
      quote:
        "Implementation was seamless with their white-label solution. Citizens love the mobile app and our efficiency metrics are at an all-time high.",
      author: "Maria Rodriguez",
      role: "Service Innovation Manager",
      company: "City Government Services",
    },
  ]

  const pricingTiers = [
    {
      name: "Starter",
      price: "$299",
      period: "/month",
      description: "Perfect for small institutions",
      features: [
        "Up to 3 service counters",
        "Basic queue management",
        "Mobile & web access",
        "Email notifications",
        "Basic analytics",
        "Standard support",
      ],
      popular: false,
    },
    {
      name: "Professional",
      price: "$799",
      period: "/month",
      description: "Ideal for growing organizations",
      features: [
        "Up to 10 service counters",
        "Advanced queue management",
        "Multi-channel access",
        "SMS & push notifications",
        "Advanced analytics & reporting",
        "API access",
        "Priority support",
        "Custom branding",
      ],
      popular: true,
    },
    {
      name: "Enterprise",
      price: "Custom",
      period: "",
      description: "For large-scale operations",
      features: [
        "Unlimited service counters",
        "AI-powered optimization",
        "White-label solution",
        "Predictive analytics",
        "Custom integrations",
        "Dedicated account manager",
        "24/7 premium support",
        "SLA guarantee",
      ],
      popular: false,
    },
  ]

  return (
    <div className="min-h-screen bg-background">
      <nav className="border-b border-border bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60 sticky top-0 z-50">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="flex h-16 items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary">
                <Sparkles className="h-5 w-5 text-primary-foreground" />
              </div>
              <h1 className="text-2xl font-bold bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
                Zentry
              </h1>
            </div>

            <div className="hidden md:flex items-center space-x-8">
              <a href="#features" className="text-foreground hover:text-primary transition-colors">
                Features
              </a>
              <a href="#pricing" className="text-foreground hover:text-primary transition-colors">
                Pricing
              </a>
              <a href="#testimonials" className="text-foreground hover:text-primary transition-colors">
                Testimonials
              </a>
              <a href="#institutions" className="text-foreground hover:text-primary transition-colors">
                Demo Access
              </a>
            </div>

            <div className="hidden md:flex items-center space-x-4">
              <Button variant="outline" onClick={handleLogin}>
                Sign In
              </Button>
              <Button className="bg-primary text-primary-foreground hover:bg-primary/90" onClick={handleStartTrial}>
                Start Free Trial
              </Button>
            </div>

            <button className="md:hidden" onClick={() => setMobileMenuOpen(!mobileMenuOpen)}>
              {mobileMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
          </div>

          {mobileMenuOpen && (
            <div className="md:hidden py-4 space-y-4">
              <a href="#features" className="block text-foreground hover:text-primary transition-colors">
                Features
              </a>
              <a href="#pricing" className="block text-foreground hover:text-primary transition-colors">
                Pricing
              </a>
              <a href="#testimonials" className="block text-foreground hover:text-primary transition-colors">
                Testimonials
              </a>
              <a href="#institutions" className="block text-foreground hover:text-primary transition-colors">
                Demo Access
              </a>
              <div className="pt-4 space-y-2">
                <Button variant="outline" className="w-full bg-transparent" onClick={handleLogin}>
                  Sign In
                </Button>
                <Button
                  className="w-full bg-primary text-primary-foreground hover:bg-primary/90"
                  onClick={handleStartTrial}
                >
                  Start Free Trial
                </Button>
              </div>
            </div>
          )}
        </div>
      </nav>

      <section className="relative py-24 lg:py-32 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-primary/5 via-transparent to-accent/5"></div>
        <div className="mx-auto max-w-7xl px-6 lg:px-8 relative">
          <div className="mx-auto max-w-4xl text-center">
            <div className="mb-8">
              <Badge className="bg-primary text-primary-foreground border-primary px-4 py-2">
                🚀 Now with AI-Powered Queue Optimization
              </Badge>
            </div>
            <h1 className="text-5xl font-bold tracking-tight text-foreground sm:text-7xl text-balance">
              The Future of
              <span className="bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
                {" "}
                Queue Management
              </span>
            </h1>
            <p className="mt-8 text-xl leading-8 text-muted-foreground text-pretty max-w-3xl mx-auto">
              Transform customer experience with AI-powered queue management. Reduce wait times by 85%, boost
              satisfaction, and optimize operations with our enterprise-grade SaaS platform.
            </p>
            <div className="mt-12 flex flex-col sm:flex-row items-center justify-center gap-4">
              <Button
                size="lg"
                className="bg-primary text-primary-foreground hover:bg-primary/90 px-8 py-4 text-lg"
                onClick={handleStartTrial}
              >
                Start Free 30-Day Trial
              </Button>
              <Button variant="outline" size="lg" className="px-8 py-4 text-lg bg-transparent">
                Watch Demo
              </Button>
            </div>
            <p className="mt-4 text-sm text-muted-foreground">
              No credit card required • Setup in under 5 minutes • Cancel anytime
            </p>
          </div>
        </div>
      </section>

      <section id="features" className="py-24 bg-muted/30">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="mx-auto max-w-2xl text-center">
            <h2 className="text-4xl font-bold tracking-tight text-foreground sm:text-5xl">
              Everything you need for modern queue management
            </h2>
            <p className="mt-6 text-xl text-muted-foreground">AI-powered tools designed for the digital age</p>
          </div>

          <div className="mx-auto mt-20 max-w-2xl sm:mt-24 lg:mt-32 lg:max-w-none">
            <div className="grid max-w-xl grid-cols-1 gap-8 lg:max-w-none lg:grid-cols-3">
              {features.map((feature) => (
                <Card
                  key={feature.title}
                  className="bg-card border-border hover:shadow-lg transition-all duration-300 hover:border-primary/20"
                >
                  <CardHeader>
                    <div className="flex items-center gap-4">
                      <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-gradient-to-br from-primary to-accent">
                        <feature.icon className="h-6 w-6 text-white" />
                      </div>
                      <CardTitle className="text-xl text-card-foreground">{feature.title}</CardTitle>
                    </div>
                  </CardHeader>
                  <CardContent>
                    <p className="text-muted-foreground leading-relaxed">{feature.description}</p>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section id="pricing" className="py-24">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="mx-auto max-w-2xl text-center">
            <h2 className="text-4xl font-bold tracking-tight text-foreground sm:text-5xl">
              Simple, transparent pricing
            </h2>
            <p className="mt-6 text-xl text-muted-foreground">
              Choose the perfect plan for your institution. All plans include our core features.
            </p>
          </div>

          <div className="mx-auto mt-20 grid max-w-lg grid-cols-1 gap-8 lg:max-w-none lg:grid-cols-3">
            {pricingTiers.map((tier) => (
              <Card
                key={tier.name}
                className={`relative bg-card border-border ${tier.popular ? "border-primary shadow-lg scale-105" : ""}`}
              >
                {tier.popular && (
                  <div className="absolute -top-4 left-1/2 transform -translate-x-1/2">
                    <Badge className="bg-primary text-primary-foreground px-4 py-1">Most Popular</Badge>
                  </div>
                )}
                <CardHeader className="text-center pb-8">
                  <CardTitle className="text-2xl font-bold text-card-foreground">{tier.name}</CardTitle>
                  <div className="mt-4">
                    <span className="text-4xl font-bold text-primary">{tier.price}</span>
                    <span className="text-muted-foreground">{tier.period}</span>
                  </div>
                  <p className="mt-2 text-muted-foreground">{tier.description}</p>
                </CardHeader>
                <CardContent className="space-y-6">
                  <ul className="space-y-3">
                    {tier.features.map((feature, index) => (
                      <li key={index} className="flex items-center gap-3">
                        <Check className="h-5 w-5 text-primary flex-shrink-0" />
                        <span className="text-card-foreground">{feature}</span>
                      </li>
                    ))}
                  </ul>
                  <Button
                    className={`w-full ${tier.popular ? "bg-primary text-primary-foreground hover:bg-primary/90" : "bg-secondary text-secondary-foreground hover:bg-secondary/90"}`}
                    onClick={tier.name === "Enterprise" ? undefined : handleStartTrial}
                  >
                    {tier.name === "Enterprise" ? "Contact Sales" : "Start Free Trial"}
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      <section id="benefits" className="py-24 bg-muted/30">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="mx-auto max-w-2xl text-center">
            <h2 className="text-4xl font-bold tracking-tight text-foreground sm:text-5xl">
              Proven Results Across Industries
            </h2>
            <p className="mt-6 text-xl text-muted-foreground">
              See the measurable impact Zentry has on customer satisfaction and operational efficiency
            </p>
          </div>

          <div className="mx-auto mt-20 grid max-w-2xl grid-cols-1 gap-8 sm:mt-24 lg:mx-0 lg:max-w-none lg:grid-cols-4">
            {benefits.map((benefit, index) => (
              <div key={index} className="text-center">
                <div className="text-5xl font-bold bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
                  {benefit.stat}
                </div>
                <div className="mt-4 text-lg text-muted-foreground">{benefit.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="testimonials" className="py-24">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="mx-auto max-w-2xl text-center">
            <h2 className="text-4xl font-bold tracking-tight text-foreground sm:text-5xl">
              Trusted by Industry Leaders
            </h2>
            <p className="mt-6 text-xl text-muted-foreground">
              Join 500+ institutions already transforming their customer experience
            </p>
          </div>

          <div className="mx-auto mt-20 grid max-w-2xl grid-cols-1 gap-8 lg:mx-0 lg:max-w-none lg:grid-cols-3">
            {testimonials.map((testimonial, index) => (
              <Card key={index} className="bg-card border-border hover:shadow-lg transition-all duration-300">
                <CardContent className="pt-8">
                  <div className="flex mb-6">
                    {[...Array(5)].map((_, i) => (
                      <Star key={i} className="h-5 w-5 fill-accent text-accent" />
                    ))}
                  </div>
                  <blockquote className="text-card-foreground mb-6 text-lg leading-relaxed">
                    "{testimonial.quote}"
                  </blockquote>
                  <div className="text-sm">
                    <div className="font-semibold text-card-foreground text-base">{testimonial.author}</div>
                    <div className="text-muted-foreground">{testimonial.role}</div>
                    <div className="text-primary font-medium">{testimonial.company}</div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      <section id="institutions" className="py-24 bg-muted/30">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="mx-auto max-w-2xl text-center mb-16">
            <h2 className="text-4xl font-bold tracking-tight text-foreground sm:text-5xl">Try Our Live Demo</h2>
            <p className="mt-6 text-xl text-muted-foreground">
              Experience Zentry in action with our interactive demo institutions
            </p>
          </div>

          {/* Institution Type Filter */}
          <div className="flex flex-wrap justify-center gap-3 mb-12">
            <Button
              variant={selectedType === null ? "default" : "outline"}
              onClick={() => setSelectedType(null)}
              className={selectedType === null ? "bg-primary text-primary-foreground" : ""}
            >
              All Demo Sites
            </Button>
            {institutionTypes.map((type) => (
              <Button
                key={type.type}
                variant={selectedType === type.type ? "default" : "outline"}
                onClick={() => setSelectedType(type.type)}
                className={selectedType === type.type ? "bg-primary text-primary-foreground" : ""}
              >
                <type.icon className="h-4 w-4 mr-2" />
                {type.label}
              </Button>
            ))}
          </div>

          {/* Institutions Grid */}
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredInstitutions.map((institution) => {
              const typeInfo = institutionTypes.find((t) => t.type === institution.type)
              return (
                <Card
                  key={institution.id}
                  className="cursor-pointer transition-all duration-200 hover:shadow-lg hover:border-primary/50 bg-card hover:scale-105"
                  onClick={() => handleInstitutionSelect(institution.id)}
                >
                  <CardHeader>
                    <div className="flex items-start justify-between">
                      <div className="space-y-2">
                        <CardTitle className="text-lg text-card-foreground">{institution.name}</CardTitle>
                        <div className="flex items-center gap-2">
                          {typeInfo && <typeInfo.icon className="h-4 w-4 text-muted-foreground" />}
                          <Badge variant="secondary" className={typeInfo?.color}>
                            {typeInfo?.label}
                          </Badge>
                        </div>
                      </div>
                      <Badge
                        variant="secondary"
                        className={institution.isActive ? "bg-green-100 text-green-800" : "bg-red-100 text-red-800"}
                      >
                        {institution.isActive ? "Live Demo" : "Offline"}
                      </Badge>
                    </div>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div className="space-y-2">
                      <div className="flex items-center gap-2 text-sm text-muted-foreground">
                        <MapPin className="h-4 w-4" />
                        <span>{institution.address}</span>
                      </div>
                      <div className="flex items-center gap-2 text-sm text-muted-foreground">
                        <Phone className="h-4 w-4" />
                        <span>{institution.phone}</span>
                      </div>
                    </div>

                    <div className="pt-2">
                      <Button className="w-full bg-primary text-primary-foreground hover:bg-primary/90">
                        <ArrowRight className="h-4 w-4 mr-2" />
                        Try Live Demo
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              )
            })}
          </div>

          {filteredInstitutions.length === 0 && (
            <div className="text-center py-12">
              <p className="text-muted-foreground">No demo institutions found for the selected type.</p>
            </div>
          )}
        </div>
      </section>

      <section className="py-24 bg-gradient-to-r from-primary to-accent">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="mx-auto max-w-2xl text-center">
            <h2 className="text-4xl font-bold tracking-tight text-white sm:text-5xl">
              Ready to Transform Your Customer Experience?
            </h2>
            <p className="mt-6 text-xl text-white/90">
              Join 500+ institutions already using Zentry to deliver exceptional service and boost efficiency
            </p>
            <div className="mt-12 flex flex-col sm:flex-row items-center justify-center gap-4">
              <Button
                size="lg"
                variant="secondary"
                className="bg-white text-primary hover:bg-white/90 px-8 py-4 text-lg"
                onClick={handleStartTrial}
              >
                Start Free 30-Day Trial
              </Button>
              <Button
                variant="outline"
                size="lg"
                className="border-white text-white hover:bg-white hover:text-primary bg-transparent px-8 py-4 text-lg"
              >
                Schedule Demo
              </Button>
            </div>
            <p className="mt-4 text-sm text-white/80">No setup fees • Cancel anytime • 24/7 support included</p>
          </div>
        </div>
      </section>

      <footer className="bg-sidebar border-t border-sidebar-border">
        <div className="mx-auto max-w-7xl px-6 py-16 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            <div className="col-span-1 md:col-span-2">
              <div className="flex items-center gap-3 mb-6">
                <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary">
                  <Sparkles className="h-5 w-5 text-primary-foreground" />
                </div>
                <h3 className="text-2xl font-bold bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
                  Zentry
                </h3>
              </div>
              <p className="text-sidebar-foreground/80 mb-6 max-w-md">
                The leading AI-powered queue management platform for modern institutions. Transform customer experience,
                optimize operations, and boost efficiency with our enterprise SaaS solution.
              </p>
              <div className="flex space-x-4">
                <Button variant="outline" size="sm">
                  Privacy Policy
                </Button>
                <Button variant="outline" size="sm">
                  Terms of Service
                </Button>
              </div>
            </div>

            <div>
              <h4 className="font-semibold text-sidebar-foreground mb-4">Product</h4>
              <ul className="space-y-3 text-sidebar-foreground/80">
                <li>
                  <a href="#features" className="hover:text-sidebar-foreground transition-colors">
                    Features
                  </a>
                </li>
                <li>
                  <a href="#pricing" className="hover:text-sidebar-foreground transition-colors">
                    Pricing
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-sidebar-foreground transition-colors">
                    Integrations
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-sidebar-foreground transition-colors">
                    API Documentation
                  </a>
                </li>
              </ul>
            </div>

            <div>
              <h4 className="font-semibold text-sidebar-foreground mb-4">Support</h4>
              <ul className="space-y-3 text-sidebar-foreground/80">
                <li>
                  <a href="#" className="hover:text-sidebar-foreground transition-colors">
                    Help Center
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-sidebar-foreground transition-colors">
                    Contact Support
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-sidebar-foreground transition-colors">
                    System Status
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-sidebar-foreground transition-colors">
                    Book Demo
                  </a>
                </li>
              </ul>
            </div>
          </div>

          <div className="mt-12 pt-8 border-t border-sidebar-border text-center">
            <p className="text-sidebar-foreground/60">© 2024 Zentry Queue Management Platform. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  )
}
