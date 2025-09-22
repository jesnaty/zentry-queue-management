"use client"

import { useState, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Progress } from "@/components/ui/progress"
import { Clock, Users, MapPin, Wifi } from "lucide-react"
import { useQueueStore } from "@/lib/queue-store"
import { useTenantStore } from "@/lib/tenant-store"
import { QueueNotifications } from "@/components/queue-notifications"

export default function CustomerInterface() {
  const [selectedService, setSelectedService] = useState<any>(null)
  const [currentTicket, setCurrentTicket] = useState<any>(null)
  const [step, setStep] = useState<"select" | "confirm" | "waiting">("select")

  const { services, addToQueue, getQueuePosition, getEstimatedWait, queue } = useQueueStore()
  const { currentInstitution } = useTenantStore()

  useEffect(() => {
    if (currentTicket) {
      const updatedTicket = queue.find((q) => q.id === currentTicket.id)
      if (updatedTicket) {
        setCurrentTicket({
          ...updatedTicket,
          position: getQueuePosition(updatedTicket.id),
          estimatedWait: getEstimatedWait(updatedTicket.id),
        })
      }
    }
  }, [queue, currentTicket, getQueuePosition, getEstimatedWait])

  const handleServiceSelect = (service: any) => {
    if (!service.available) return
    setSelectedService(service)
    setStep("confirm")
  }

  const handleJoinQueue = () => {
    if (!selectedService) return

    try {
      const ticket = addToQueue(
        {
          name: "Customer",
          phone: "+1234567890",
          email: "customer@example.com",
        },
        selectedService.id,
      )

      setCurrentTicket({
        ...ticket,
        position: getQueuePosition(ticket.id),
        estimatedWait: getEstimatedWait(ticket.id),
      })
      setStep("waiting")
    } catch (error) {
      console.error("Failed to join queue:", error)
    }
  }

  const handleBackToServices = () => {
    setSelectedService(null)
    setCurrentTicket(null)
    setStep("select")
  }

  if (step === "waiting" && currentTicket) {
    return (
      <div className="min-h-screen bg-background p-4">
        <QueueNotifications />
        <div className="mx-auto max-w-md space-y-6">
          <div className="text-center space-y-2">
            <div className="flex items-center justify-center gap-2">
              <h1 className="text-2xl font-bold text-foreground">Zentry Queue</h1>
              <Wifi className="h-5 w-5 text-accent" />
            </div>
            <p className="text-muted-foreground">Your position in queue</p>
          </div>

          <Card className="bg-card border-border">
            <CardHeader className="text-center pb-4">
              <div className="mx-auto w-16 h-16 bg-accent rounded-full flex items-center justify-center mb-4">
                <span className="text-2xl font-bold text-accent-foreground">{currentTicket.ticketNumber}</span>
              </div>
              <CardTitle className="text-xl text-card-foreground">{currentTicket.service}</CardTitle>
              <CardDescription>Ticket Number: {currentTicket.ticketNumber}</CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="text-center">
                <Badge
                  className={
                    currentTicket.status === "called"
                      ? "bg-blue-100 text-blue-800 animate-pulse"
                      : currentTicket.status === "serving"
                        ? "bg-green-100 text-green-800"
                        : "bg-yellow-100 text-yellow-800"
                  }
                >
                  {currentTicket.status === "called"
                    ? "🔔 YOU'RE CALLED!"
                    : currentTicket.status === "serving"
                      ? "Being Served"
                      : "Waiting"}
                </Badge>
              </div>

              <div className="text-center space-y-2">
                <div className="text-3xl font-bold text-accent">#{currentTicket.position}</div>
                <p className="text-sm text-muted-foreground">Position in queue</p>
              </div>

              <div className="space-y-2">
                <div className="flex justify-between text-sm">
                  <span className="text-muted-foreground">Queue Progress</span>
                  <span className="text-muted-foreground">{Math.max(0, 10 - currentTicket.position)}/10</span>
                </div>
                <Progress value={Math.max(0, (10 - currentTicket.position) * 10)} className="h-2" />
              </div>

              <div className="flex items-center justify-center gap-2 p-4 bg-muted rounded-lg">
                <Clock className="h-5 w-5 text-muted-foreground" />
                <span className="font-medium text-muted-foreground">
                  Estimated wait: {currentTicket.estimatedWait} minutes
                </span>
              </div>

              <div className="flex items-center justify-center gap-2">
                <div className="w-2 h-2 bg-accent rounded-full animate-pulse"></div>
                <span className="text-sm text-muted-foreground">
                  {currentTicket.status === "called" ? "Please proceed to service counter" : "Waiting for service"}
                </span>
              </div>
            </CardContent>
          </Card>

          <div className="space-y-3">
            <Button variant="outline" className="w-full bg-transparent" onClick={handleBackToServices}>
              Leave Queue
            </Button>
            <p className="text-xs text-center text-muted-foreground">
              You'll receive a notification when it's your turn
            </p>
          </div>
        </div>
      </div>
    )
  }

  if (step === "confirm" && selectedService) {
    return (
      <div className="min-h-screen bg-background p-4">
        <div className="mx-auto max-w-md space-y-6">
          <div className="text-center space-y-2">
            <h1 className="text-2xl font-bold text-foreground">Zentry Queue</h1>
            <p className="text-muted-foreground">Confirm your service</p>
          </div>

          <Card className="bg-card border-border">
            <CardHeader>
              <CardTitle className="text-card-foreground">{selectedService.name}</CardTitle>
              <CardDescription>{selectedService.description}</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div className="flex items-center gap-2">
                  <Clock className="h-4 w-4 text-muted-foreground" />
                  <div>
                    <p className="text-sm font-medium text-card-foreground">{selectedService.estimatedWait} min</p>
                    <p className="text-xs text-muted-foreground">Est. wait</p>
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  <Users className="h-4 w-4 text-muted-foreground" />
                  <div>
                    <p className="text-sm font-medium text-card-foreground">{selectedService.currentQueue}</p>
                    <p className="text-xs text-muted-foreground">In queue</p>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>

          <div className="space-y-3">
            <Button className="w-full bg-primary text-primary-foreground hover:bg-primary/90" onClick={handleJoinQueue}>
              Join Queue
            </Button>
            <Button variant="outline" className="w-full bg-transparent" onClick={() => setStep("select")}>
              Back to Services
            </Button>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-background p-4">
      <div className="mx-auto max-w-md space-y-6">
        <div className="text-center space-y-2">
          <div className="flex items-center justify-center gap-2">
            <h1 className="text-2xl font-bold text-foreground">Zentry Queue</h1>
            <Wifi className="h-5 w-5 text-accent" />
          </div>
          <p className="text-muted-foreground">Select a service to join the queue</p>
        </div>

        <Card className="bg-card border-border">
          <CardContent className="flex items-center gap-3 pt-6">
            <MapPin className="h-5 w-5 text-accent" />
            <div>
              <p className="font-medium text-card-foreground">{currentInstitution?.name}</p>
              <p className="text-sm text-muted-foreground">{currentInstitution?.address}</p>
            </div>
          </CardContent>
        </Card>

        <div className="space-y-3">
          <h2 className="text-lg font-semibold text-foreground">Available Services</h2>
          {services.map((service) => (
            <Card
              key={service.id}
              className={`cursor-pointer transition-all duration-200 ${
                service.status === "active"
                  ? "hover:shadow-md hover:border-accent/50 bg-card"
                  : "opacity-50 cursor-not-allowed bg-muted"
              }`}
              onClick={() => handleServiceSelect({ ...service, available: service.status === "active" })}
            >
              <CardHeader className="pb-3">
                <div className="flex items-start justify-between">
                  <div className="space-y-1">
                    <CardTitle className="text-base text-card-foreground">{service.name}</CardTitle>
                    <CardDescription className="text-sm">{service.description}</CardDescription>
                  </div>
                  {service.status === "active" ? (
                    <Badge variant="secondary" className="bg-accent/10 text-accent">
                      Available
                    </Badge>
                  ) : (
                    <Badge variant="secondary" className="bg-muted text-muted-foreground">
                      {service.status === "paused" ? "Paused" : "Closed"}
                    </Badge>
                  )}
                </div>
              </CardHeader>
              {service.status === "active" && (
                <CardContent className="pt-0">
                  <div className="flex items-center justify-between text-sm">
                    <div className="flex items-center gap-4">
                      <div className="flex items-center gap-1">
                        <Clock className="h-4 w-4 text-muted-foreground" />
                        <span className="text-muted-foreground">{service.avgWaitTime} min</span>
                      </div>
                      <div className="flex items-center gap-1">
                        <Users className="h-4 w-4 text-muted-foreground" />
                        <span className="text-muted-foreground">{service.currentQueue} waiting</span>
                      </div>
                    </div>
                  </div>
                </CardContent>
              )}
            </Card>
          ))}
        </div>

        <div className="text-center pt-4">
          <p className="text-xs text-muted-foreground">Need help? Ask our staff for assistance</p>
        </div>
      </div>
    </div>
  )
}
