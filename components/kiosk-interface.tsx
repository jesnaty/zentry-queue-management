"use client"

import type React from "react"
import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Clock, CheckCircle, ArrowRight, User } from "lucide-react"
import { useQueueStore } from "@/lib/queue-store"
import { useTenantStore } from "@/lib/tenant-store"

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

export default function KioskInterface() {
  const [step, setStep] = useState<"welcome" | "services" | "info" | "confirmation" | "success">("welcome")
  const [selectedService, setSelectedService] = useState<any>(null)
  const [customerInfo, setCustomerInfo] = useState<CustomerInfo>({ name: "", phone: "", email: "" })
  const [ticketNumber, setTicketNumber] = useState<string>("")

  const { services, addToQueue } = useQueueStore()
  const { currentInstitution } = useTenantStore()

  const mockServices: Service[] = services.map((service) => ({
    ...service,
    available: service.status === "active",
    icon: <User className="h-8 w-8" />,
  }))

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
    if (!selectedService) return

    try {
      const ticket = addToQueue(customerInfo, selectedService.id)
      setTicketNumber(ticket.ticketNumber)
      setStep("success")
    } catch (error) {
      console.error("Failed to check in:", error)
    }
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

  return (
    <div className="min-h-screen bg-background p-8">
      <div className="mx-auto max-w-4xl">
        <div className="text-center space-y-12">
          <div className="space-y-6">
            <h1 className="text-5xl font-bold text-foreground">Welcome to {currentInstitution?.name}</h1>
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
