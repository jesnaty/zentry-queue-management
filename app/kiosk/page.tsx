"use client"

import type React from "react"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Clock, Users, CheckCircle, ArrowRight, Phone, Mail, User } from "lucide-react"

interface Service {
  id: string
  name: string
  description: string
  estimatedWait: number
  currentQueue: number
  available: boolean
  icon: React.ReactNode
}

interface CustomerInfo {
  name: string
  phone: string
  email?: string
}

const mockServices: Service[] = [
  {
    id: "1",
    name: "Account Services",
    description: "Open accounts, deposits, withdrawals",
    estimatedWait: 15,
    currentQueue: 8,
    available: true,
    icon: <User className="h-8 w-8" />,
  },
  {
    id: "2",
    name: "Loan Services",
    description: "Personal loans, mortgages, credit applications",
    estimatedWait: 25,
    currentQueue: 12,
    available: true,
    icon: <CheckCircle className="h-8 w-8" />,
  },
  {
    id: "3",
    name: "Investment Advisory",
    description: "Portfolio management, financial planning",
    estimatedWait: 35,
    currentQueue: 5,
    available: true,
    icon: <ArrowRight className="h-8 w-8" />,
  },
  {
    id: "4",
    name: "Business Banking",
    description: "Corporate accounts, business loans",
    estimatedWait: 0,
    currentQueue: 0,
    available: false,
    icon: <Users className="h-8 w-8" />,
  },
]

export default function KioskInterface() {
  const [step, setStep] = useState<"welcome" | "services" | "info" | "confirmation" | "success">("welcome")
  const [selectedService, setSelectedService] = useState<Service | null>(null)
  const [customerInfo, setCustomerInfo] = useState<CustomerInfo>({ name: "", phone: "", email: "" })
  const [ticketNumber, setTicketNumber] = useState<string>("")

  const handleServiceSelect = (service: Service) => {
    if (!service.available) return
    setSelectedService(service)
    setStep("info")
  }

  const handleInfoSubmit = () => {
    if (!customerInfo.name || !customerInfo.phone) return
    setStep("confirmation")
  }

  const handleConfirmCheckIn = () => {
    const ticket = `A${Math.floor(Math.random() * 900) + 100}`
    setTicketNumber(ticket)
    setStep("success")
  }

  const handleStartOver = () => {
    setStep("welcome")
    setSelectedService(null)
    setCustomerInfo({ name: "", phone: "", email: "" })
    setTicketNumber("")
  }

  if (step === "success") {
    return (
      <div className="min-h-screen bg-background p-8">
        <div className="mx-auto max-w-4xl">
          {/* Success Screen */}
          <div className="text-center space-y-8">
            <div className="space-y-4">
              <div className="mx-auto w-24 h-24 bg-accent rounded-full flex items-center justify-center">
                <CheckCircle className="h-12 w-12 text-accent-foreground" />
              </div>
              <h1 className="text-4xl font-bold text-foreground">Check-in Complete!</h1>
              <p className="text-xl text-muted-foreground">You're all set. Please take a seat.</p>
            </div>

            <Card className="bg-card border-border max-w-md mx-auto">
              <CardHeader className="text-center">
                <div className="mx-auto w-20 h-20 bg-accent/10 rounded-full flex items-center justify-center mb-4">
                  <span className="text-3xl font-bold text-accent">{ticketNumber}</span>
                </div>
                <CardTitle className="text-2xl text-card-foreground">Your Ticket</CardTitle>
                <CardDescription className="text-lg">{selectedService?.name}</CardDescription>
              </CardHeader>
              <CardContent className="text-center space-y-4">
                <div className="text-2xl font-bold text-accent">
                  Position #{selectedService?.currentQueue ? selectedService.currentQueue + 1 : 1}
                </div>
                <div className="flex items-center justify-center gap-2 text-muted-foreground">
                  <Clock className="h-5 w-5" />
                  <span className="text-lg">Est. wait: {selectedService?.estimatedWait} minutes</span>
                </div>
              </CardContent>
            </Card>

            <div className="space-y-4">
              <p className="text-lg text-muted-foreground">We'll call your number when it's your turn</p>
              <Button
                size="lg"
                className="bg-primary text-primary-foreground hover:bg-primary/90 px-12 py-6 text-xl"
                onClick={handleStartOver}
              >
                Check In Another Customer
              </Button>
            </div>
          </div>
        </div>
      </div>
    )
  }

  if (step === "confirmation") {
    return (
      <div className="min-h-screen bg-background p-8">
        <div className="mx-auto max-w-4xl space-y-8">
          {/* Header */}
          <div className="text-center space-y-2">
            <h1 className="text-3xl font-bold text-foreground">Confirm Your Information</h1>
            <p className="text-xl text-muted-foreground">Please review before checking in</p>
          </div>

          <div className="grid md:grid-cols-2 gap-8">
            {/* Service Info */}
            <Card className="bg-card border-border">
              <CardHeader>
                <CardTitle className="text-xl text-card-foreground flex items-center gap-3">
                  {selectedService?.icon}
                  {selectedService?.name}
                </CardTitle>
                <CardDescription className="text-base">{selectedService?.description}</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="grid grid-cols-2 gap-4">
                  <div className="flex items-center gap-2">
                    <Clock className="h-5 w-5 text-muted-foreground" />
                    <div>
                      <p className="font-medium text-card-foreground">{selectedService?.estimatedWait} min</p>
                      <p className="text-sm text-muted-foreground">Est. wait</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-2">
                    <Users className="h-5 w-5 text-muted-foreground" />
                    <div>
                      <p className="font-medium text-card-foreground">{selectedService?.currentQueue}</p>
                      <p className="text-sm text-muted-foreground">In queue</p>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Customer Info */}
            <Card className="bg-card border-border">
              <CardHeader>
                <CardTitle className="text-xl text-card-foreground">Your Information</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-3">
                  <div className="flex items-center gap-3">
                    <User className="h-5 w-5 text-muted-foreground" />
                    <div>
                      <p className="font-medium text-card-foreground">{customerInfo.name}</p>
                      <p className="text-sm text-muted-foreground">Full Name</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-3">
                    <Phone className="h-5 w-5 text-muted-foreground" />
                    <div>
                      <p className="font-medium text-card-foreground">{customerInfo.phone}</p>
                      <p className="text-sm text-muted-foreground">Phone Number</p>
                    </div>
                  </div>
                  {customerInfo.email && (
                    <div className="flex items-center gap-3">
                      <Mail className="h-5 w-5 text-muted-foreground" />
                      <div>
                        <p className="font-medium text-card-foreground">{customerInfo.email}</p>
                        <p className="text-sm text-muted-foreground">Email Address</p>
                      </div>
                    </div>
                  )}
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Actions */}
          <div className="flex justify-center gap-4">
            <Button
              variant="outline"
              size="lg"
              className="px-8 py-6 text-lg bg-transparent"
              onClick={() => setStep("info")}
            >
              Back to Edit
            </Button>
            <Button
              size="lg"
              className="bg-primary text-primary-foreground hover:bg-primary/90 px-12 py-6 text-lg"
              onClick={handleConfirmCheckIn}
            >
              Confirm Check-in
            </Button>
          </div>
        </div>
      </div>
    )
  }

  if (step === "info") {
    return (
      <div className="min-h-screen bg-background p-8">
        <div className="mx-auto max-w-2xl space-y-8">
          {/* Header */}
          <div className="text-center space-y-2">
            <h1 className="text-3xl font-bold text-foreground">Your Information</h1>
            <p className="text-xl text-muted-foreground">Please provide your details</p>
          </div>

          {/* Selected Service */}
          <Card className="bg-muted border-border">
            <CardContent className="flex items-center gap-4 pt-6">
              {selectedService?.icon}
              <div>
                <h3 className="font-semibold text-foreground">{selectedService?.name}</h3>
                <p className="text-sm text-muted-foreground">{selectedService?.description}</p>
              </div>
            </CardContent>
          </Card>

          {/* Form */}
          <Card className="bg-card border-border">
            <CardHeader>
              <CardTitle className="text-xl text-card-foreground">Contact Information</CardTitle>
              <CardDescription>We'll use this to notify you when it's your turn</CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="space-y-2">
                <Label htmlFor="name" className="text-base font-medium">
                  Full Name *
                </Label>
                <Input
                  id="name"
                  placeholder="Enter your full name"
                  value={customerInfo.name}
                  onChange={(e) => setCustomerInfo({ ...customerInfo, name: e.target.value })}
                  className="h-12 text-lg"
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="phone" className="text-base font-medium">
                  Phone Number *
                </Label>
                <Input
                  id="phone"
                  placeholder="Enter your phone number"
                  value={customerInfo.phone}
                  onChange={(e) => setCustomerInfo({ ...customerInfo, phone: e.target.value })}
                  className="h-12 text-lg"
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="email" className="text-base font-medium">
                  Email Address (Optional)
                </Label>
                <Input
                  id="email"
                  type="email"
                  placeholder="Enter your email address"
                  value={customerInfo.email}
                  onChange={(e) => setCustomerInfo({ ...customerInfo, email: e.target.value })}
                  className="h-12 text-lg"
                />
              </div>
            </CardContent>
          </Card>

          {/* Actions */}
          <div className="flex justify-center gap-4">
            <Button
              variant="outline"
              size="lg"
              className="px-8 py-6 text-lg bg-transparent"
              onClick={() => setStep("services")}
            >
              Back to Services
            </Button>
            <Button
              size="lg"
              className="bg-primary text-primary-foreground hover:bg-primary/90 px-12 py-6 text-lg"
              onClick={handleInfoSubmit}
              disabled={!customerInfo.name || !customerInfo.phone}
            >
              Continue
            </Button>
          </div>
        </div>
      </div>
    )
  }

  if (step === "services") {
    return (
      <div className="min-h-screen bg-background p-8">
        <div className="mx-auto max-w-6xl space-y-8">
          {/* Header */}
          <div className="text-center space-y-2">
            <h1 className="text-3xl font-bold text-foreground">Select a Service</h1>
            <p className="text-xl text-muted-foreground">Choose the service you need today</p>
          </div>

          {/* Services Grid */}
          <div className="grid md:grid-cols-2 lg:grid-cols-2 gap-6">
            {mockServices.map((service) => (
              <Card
                key={service.id}
                className={`cursor-pointer transition-all duration-200 h-full ${
                  service.available
                    ? "hover:shadow-lg hover:border-accent/50 bg-card"
                    : "opacity-50 cursor-not-allowed bg-muted"
                }`}
                onClick={() => handleServiceSelect(service)}
              >
                <CardHeader className="pb-4">
                  <div className="flex items-start justify-between">
                    <div className="flex items-center gap-4">
                      <div
                        className={`p-3 rounded-lg ${service.available ? "bg-accent/10 text-accent" : "bg-muted text-muted-foreground"}`}
                      >
                        {service.icon}
                      </div>
                      <div className="space-y-1">
                        <CardTitle className="text-xl text-card-foreground">{service.name}</CardTitle>
                        <CardDescription className="text-base">{service.description}</CardDescription>
                      </div>
                    </div>
                    {service.available ? (
                      <Badge variant="secondary" className="bg-accent/10 text-accent text-sm px-3 py-1">
                        Available
                      </Badge>
                    ) : (
                      <Badge variant="secondary" className="bg-muted text-muted-foreground text-sm px-3 py-1">
                        Closed
                      </Badge>
                    )}
                  </div>
                </CardHeader>
                {service.available && (
                  <CardContent className="pt-0">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-6">
                        <div className="flex items-center gap-2">
                          <Clock className="h-5 w-5 text-muted-foreground" />
                          <span className="text-lg font-medium text-muted-foreground">
                            {service.estimatedWait} min wait
                          </span>
                        </div>
                        <div className="flex items-center gap-2">
                          <Users className="h-5 w-5 text-muted-foreground" />
                          <span className="text-lg font-medium text-muted-foreground">
                            {service.currentQueue} in queue
                          </span>
                        </div>
                      </div>
                    </div>
                  </CardContent>
                )}
              </Card>
            ))}
          </div>

          {/* Back Button */}
          <div className="flex justify-center">
            <Button
              variant="outline"
              size="lg"
              className="px-8 py-6 text-lg bg-transparent"
              onClick={() => setStep("welcome")}
            >
              Back to Welcome
            </Button>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-background p-8">
      <div className="mx-auto max-w-4xl">
        {/* Welcome Screen */}
        <div className="text-center space-y-12">
          <div className="space-y-6">
            <h1 className="text-5xl font-bold text-foreground">Welcome to Zentry</h1>
            <p className="text-2xl text-muted-foreground">Touch anywhere to begin your check-in</p>
          </div>

          <div className="space-y-8">
            <div className="mx-auto w-32 h-32 bg-accent rounded-full flex items-center justify-center">
              <ArrowRight className="h-16 w-16 text-accent-foreground" />
            </div>

            <Button
              size="lg"
              className="bg-primary text-primary-foreground hover:bg-primary/90 px-16 py-8 text-2xl"
              onClick={() => setStep("services")}
            >
              Start Check-in
            </Button>
          </div>

          <div className="grid md:grid-cols-3 gap-8 mt-16">
            <div className="text-center space-y-3">
              <div className="mx-auto w-16 h-16 bg-muted rounded-full flex items-center justify-center">
                <User className="h-8 w-8 text-muted-foreground" />
              </div>
              <h3 className="text-lg font-semibold text-foreground">Quick Check-in</h3>
              <p className="text-muted-foreground">Fast and easy self-service</p>
            </div>
            <div className="text-center space-y-3">
              <div className="mx-auto w-16 h-16 bg-muted rounded-full flex items-center justify-center">
                <Clock className="h-8 w-8 text-muted-foreground" />
              </div>
              <h3 className="text-lg font-semibold text-foreground">Real-time Updates</h3>
              <p className="text-muted-foreground">Know your wait time</p>
            </div>
            <div className="text-center space-y-3">
              <div className="mx-auto w-16 h-16 bg-muted rounded-full flex items-center justify-center">
                <CheckCircle className="h-8 w-8 text-muted-foreground" />
              </div>
              <h3 className="text-lg font-semibold text-foreground">Secure Service</h3>
              <p className="text-muted-foreground">Professional assistance</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
