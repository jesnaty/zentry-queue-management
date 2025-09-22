"use client"

import { useState, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import {
  Users,
  Clock,
  TrendingUp,
  AlertCircle,
  CheckCircle,
  XCircle,
  Play,
  Pause,
  Settings,
  BarChart3,
  Calendar,
  UserCheck,
  Wifi,
} from "lucide-react"
import { useQueueStore } from "@/lib/queue-store"
import { useTenantStore } from "@/lib/tenant-store"
import { QueueNotifications } from "@/components/queue-notifications"

export default function InstitutionDashboard() {
  const [selectedQueue, setSelectedQueue] = useState<any>(null)

  const { queue, services, stats, callNext, completeService, markNoShow, updateServiceStatus } = useQueueStore()

  const { currentInstitution } = useTenantStore()

  useEffect(() => {
    if (selectedQueue) {
      const updatedItem = queue.find((q) => q.id === selectedQueue.id)
      if (updatedItem) {
        setSelectedQueue(updatedItem)
      }
    }
  }, [queue, selectedQueue])

  const handleCallNext = (serviceId: string) => {
    const nextCustomer = callNext(serviceId)
    if (nextCustomer) {
      console.log(`Called next customer: ${nextCustomer.ticketNumber}`)
    }
  }

  const handleCompleteService = (queueId: string) => {
    completeService(queueId)
    if (selectedQueue?.id === queueId) {
      setSelectedQueue(null)
    }
  }

  const handleToggleService = (serviceId: string) => {
    const service = services.find((s) => s.id === serviceId)
    if (service) {
      const newStatus = service.status === "active" ? "paused" : "active"
      updateServiceStatus(serviceId, newStatus)
    }
  }

  const getStatusColor = (status: string) => {
    switch (status) {
      case "waiting":
        return "bg-yellow-100 text-yellow-800"
      case "called":
        return "bg-blue-100 text-blue-800"
      case "serving":
        return "bg-green-100 text-green-800"
      case "completed":
        return "bg-gray-100 text-gray-800"
      case "no-show":
        return "bg-red-100 text-red-800"
      default:
        return "bg-gray-100 text-gray-800"
    }
  }

  const getServiceStatusIcon = (status: string) => {
    switch (status) {
      case "active":
        return <Play className="h-4 w-4 text-green-600" />
      case "paused":
        return <Pause className="h-4 w-4 text-yellow-600" />
      case "closed":
        return <XCircle className="h-4 w-4 text-red-600" />
      default:
        return null
    }
  }

  const activeQueue = queue.filter((q) => ["waiting", "called", "serving"].includes(q.status))
  const completedToday = queue.filter((q) => q.status === "completed")

  return (
    <div className="min-h-screen bg-background p-6">
      <QueueNotifications />
      <div className="mx-auto max-w-7xl space-y-6">
        <div className="flex items-center justify-between">
          <div>
            <div className="flex items-center gap-2">
              <h1 className="text-3xl font-bold text-foreground">Queue Management Dashboard</h1>
              <Wifi className="h-6 w-6 text-accent" />
            </div>
            <p className="text-muted-foreground">
              {currentInstitution?.name} - {new Date().toLocaleDateString()}
            </p>
          </div>
          <div className="flex items-center gap-3">
            <Button variant="outline" size="sm">
              <Settings className="h-4 w-4 mr-2" />
              Settings
            </Button>
            <Badge variant="secondary" className="bg-accent/10 text-accent animate-pulse">
              Live
            </Badge>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          <Card className="bg-card border-border">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-muted-foreground">Total in Queue</p>
                  <p className="text-2xl font-bold text-card-foreground">{stats.totalInQueue}</p>
                </div>
                <Users className="h-8 w-8 text-accent" />
              </div>
            </CardContent>
          </Card>
          <Card className="bg-card border-border">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-muted-foreground">Avg Wait Time</p>
                  <p className="text-2xl font-bold text-card-foreground">{stats.avgWaitTime} min</p>
                </div>
                <Clock className="h-8 w-8 text-accent" />
              </div>
            </CardContent>
          </Card>
          <Card className="bg-card border-border">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-muted-foreground">Served Today</p>
                  <p className="text-2xl font-bold text-card-foreground">{stats.totalServedToday}</p>
                </div>
                <CheckCircle className="h-8 w-8 text-accent" />
              </div>
            </CardContent>
          </Card>
          <Card className="bg-card border-border">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-muted-foreground">Efficiency</p>
                  <p className="text-2xl font-bold text-card-foreground">{stats.efficiency}%</p>
                </div>
                <TrendingUp className="h-8 w-8 text-accent" />
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Rest of the dashboard remains the same */}
        <Tabs defaultValue="queue" className="space-y-6">
          <TabsList className="grid w-full grid-cols-4">
            <TabsTrigger value="queue">Current Queue</TabsTrigger>
            <TabsTrigger value="services">Service Management</TabsTrigger>
            <TabsTrigger value="analytics">Analytics</TabsTrigger>
            <TabsTrigger value="history">History</TabsTrigger>
          </TabsList>

          <TabsContent value="queue" className="space-y-4">
            <div className="grid lg:grid-cols-3 gap-6">
              <div className="lg:col-span-2 space-y-4">
                <Card className="bg-card border-border">
                  <CardHeader>
                    <CardTitle className="text-card-foreground">Active Queue ({activeQueue.length})</CardTitle>
                    <CardDescription>Customers currently waiting for service</CardDescription>
                  </CardHeader>
                  <CardContent className="space-y-3">
                    {activeQueue.length === 0 ? (
                      <p className="text-center text-muted-foreground py-8">No customers in queue</p>
                    ) : (
                      activeQueue.map((item) => (
                        <div
                          key={item.id}
                          className={`p-4 rounded-lg border cursor-pointer transition-colors ${
                            selectedQueue?.id === item.id
                              ? "border-accent bg-accent/5"
                              : "border-border hover:bg-muted/50"
                          }`}
                          onClick={() => setSelectedQueue(item)}
                        >
                          <div className="flex items-center justify-between">
                            <div className="flex items-center gap-3">
                              <div className="font-mono text-lg font-bold text-accent">{item.ticketNumber}</div>
                              <div>
                                <p className="font-medium text-card-foreground">{item.customerName}</p>
                                <p className="text-sm text-muted-foreground">{item.service}</p>
                              </div>
                            </div>
                            <div className="flex items-center gap-2">
                              {item.priority === "high" && <AlertCircle className="h-4 w-4 text-red-500" />}
                              <Badge className={getStatusColor(item.status)}>{item.status}</Badge>
                              <span className="text-sm text-muted-foreground">{item.checkInTime}</span>
                            </div>
                          </div>
                        </div>
                      ))
                    )}
                  </CardContent>
                </Card>
              </div>

              <div className="space-y-4">
                <Card className="bg-card border-border">
                  <CardHeader>
                    <CardTitle className="text-card-foreground">Quick Actions</CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-3">
                    <Button
                      className="w-full bg-primary text-primary-foreground hover:bg-primary/90"
                      onClick={() => {
                        const activeService = services.find((s) => s.status === "active")
                        if (activeService) handleCallNext(activeService.id)
                      }}
                      disabled={!services.some((s) => s.status === "active" && s.currentQueue > 0)}
                    >
                      <UserCheck className="h-4 w-4 mr-2" />
                      Call Next Customer
                    </Button>
                    {selectedQueue && (
                      <Button
                        variant="outline"
                        className="w-full bg-transparent"
                        onClick={() => markNoShow(selectedQueue.id)}
                        disabled={selectedQueue.status !== "called"}
                      >
                        <XCircle className="h-4 w-4 mr-2" />
                        Mark No-Show
                      </Button>
                    )}
                  </CardContent>
                </Card>

                {selectedQueue && (
                  <Card className="bg-card border-border">
                    <CardHeader>
                      <CardTitle className="text-card-foreground">Customer Details</CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-3">
                      <div>
                        <p className="text-sm text-muted-foreground">Ticket Number</p>
                        <p className="font-mono text-lg font-bold text-accent">{selectedQueue.ticketNumber}</p>
                      </div>
                      <div>
                        <p className="text-sm text-muted-foreground">Customer</p>
                        <p className="font-medium text-card-foreground">{selectedQueue.customerName}</p>
                      </div>
                      <div>
                        <p className="text-sm text-muted-foreground">Service</p>
                        <p className="text-card-foreground">{selectedQueue.service}</p>
                      </div>
                      <div>
                        <p className="text-sm text-muted-foreground">Check-in Time</p>
                        <p className="text-card-foreground">{selectedQueue.checkInTime}</p>
                      </div>
                      <div>
                        <p className="text-sm text-muted-foreground">Status</p>
                        <Badge className={getStatusColor(selectedQueue.status)}>{selectedQueue.status}</Badge>
                      </div>
                      {selectedQueue.status === "serving" && (
                        <div className="pt-3">
                          <Button
                            className="w-full bg-accent text-accent-foreground hover:bg-accent/90"
                            onClick={() => handleCompleteService(selectedQueue.id)}
                          >
                            Complete Service
                          </Button>
                        </div>
                      )}
                    </CardContent>
                  </Card>
                )}
              </div>
            </div>
          </TabsContent>

          <TabsContent value="services" className="space-y-4">
            <div className="grid md:grid-cols-2 gap-4">
              {services.map((service) => (
                <Card key={service.id} className="bg-card border-border">
                  <CardHeader>
                    <div className="flex items-center justify-between">
                      <CardTitle className="text-card-foreground">{service.name}</CardTitle>
                      <div className="flex items-center gap-2">
                        {getServiceStatusIcon(service.status)}
                        <Badge
                          variant="secondary"
                          className={
                            service.status === "active"
                              ? "bg-green-100 text-green-800"
                              : service.status === "paused"
                                ? "bg-yellow-100 text-yellow-800"
                                : "bg-red-100 text-red-800"
                          }
                        >
                          {service.status}
                        </Badge>
                      </div>
                    </div>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div className="grid grid-cols-3 gap-4 text-center">
                      <div>
                        <p className="text-2xl font-bold text-accent">{service.currentQueue}</p>
                        <p className="text-xs text-muted-foreground">In Queue</p>
                      </div>
                      <div>
                        <p className="text-2xl font-bold text-card-foreground">{service.totalServed}</p>
                        <p className="text-xs text-muted-foreground">Served Today</p>
                      </div>
                      <div>
                        <p className="text-2xl font-bold text-card-foreground">{service.avgWaitTime}m</p>
                        <p className="text-xs text-muted-foreground">Avg Wait</p>
                      </div>
                    </div>
                    <div className="flex gap-2">
                      <Button
                        variant="outline"
                        size="sm"
                        className="flex-1 bg-transparent"
                        onClick={() => handleCallNext(service.id)}
                        disabled={service.status !== "active" || service.currentQueue === 0}
                      >
                        Call Next
                      </Button>
                      <Button
                        variant="outline"
                        size="sm"
                        className="flex-1 bg-transparent"
                        onClick={() => handleToggleService(service.id)}
                      >
                        {service.status === "active" ? "Pause" : "Resume"}
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </TabsContent>

          <TabsContent value="analytics" className="space-y-4">
            <div className="grid md:grid-cols-2 gap-6">
              <Card className="bg-card border-border">
                <CardHeader>
                  <CardTitle className="text-card-foreground flex items-center gap-2">
                    <BarChart3 className="h-5 w-5" />
                    Daily Performance
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    <div className="flex justify-between items-center">
                      <span className="text-muted-foreground">Customers Served</span>
                      <span className="font-bold text-card-foreground">{stats.totalServedToday}</span>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-muted-foreground">Average Wait Time</span>
                      <span className="font-bold text-card-foreground">{stats.avgWaitTime} minutes</span>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-muted-foreground">Peak Hour</span>
                      <span className="font-bold text-card-foreground">{stats.peakHour}</span>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-muted-foreground">Service Efficiency</span>
                      <span className="font-bold text-accent">{stats.efficiency}%</span>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card className="bg-card border-border">
                <CardHeader>
                  <CardTitle className="text-card-foreground flex items-center gap-2">
                    <Calendar className="h-5 w-5" />
                    Live Statistics
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    <div className="flex justify-between items-center">
                      <span className="text-muted-foreground">Active Services</span>
                      <span className="font-bold text-card-foreground">
                        {services.filter((s) => s.status === "active").length}
                      </span>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-muted-foreground">Customers Waiting</span>
                      <span className="font-bold text-card-foreground">{activeQueue.length}</span>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-muted-foreground">Currently Serving</span>
                      <span className="font-bold text-card-foreground">
                        {queue.filter((q) => q.status === "serving").length}
                      </span>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-muted-foreground">Completed Today</span>
                      <span className="font-bold text-accent">{completedToday.length}</span>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          <TabsContent value="history" className="space-y-4">
            <Card className="bg-card border-border">
              <CardHeader>
                <CardTitle className="text-card-foreground">Service History ({completedToday.length})</CardTitle>
                <CardDescription>Recently completed services</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  {completedToday.length === 0 ? (
                    <p className="text-center text-muted-foreground py-8">No completed services yet today</p>
                  ) : (
                    completedToday.slice(0, 10).map((item) => (
                      <div
                        key={item.id}
                        className="flex items-center justify-between p-3 border border-border rounded-lg"
                      >
                        <div className="flex items-center gap-3">
                          <span className="font-mono font-bold text-accent">{item.ticketNumber}</span>
                          <div>
                            <p className="font-medium text-card-foreground">{item.customerName}</p>
                            <p className="text-sm text-muted-foreground">{item.service}</p>
                          </div>
                        </div>
                        <div className="text-right">
                          <p className="text-sm text-card-foreground">{item.completedAt}</p>
                          <p className="text-sm text-muted-foreground">
                            {item.actualWait ? `${item.actualWait} min` : "N/A"}
                          </p>
                        </div>
                      </div>
                    ))
                  )}
                </div>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  )
}
