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
  Sparkles,
  Home,
  Monitor,
  Building2,
  CreditCard,
  HelpCircle,
  LogOut,
  Bell,
  ArrowLeft,
  MessageSquare,
  Send,
  Phone,
} from "lucide-react"
import { useQueueStore } from "@/lib/queue-store"
import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarGroup,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarHeader,
  SidebarInset,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarProvider,
  SidebarTrigger,
} from "@/components/ui/sidebar"
import Link from "next/link"

function AppSidebar() {
  return (
    <Sidebar>
      <SidebarHeader>
        <div className="flex items-center gap-3 px-2 py-2">
          <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary">
            <Sparkles className="h-5 w-5 text-primary-foreground" />
          </div>
          <h1 className="text-xl font-bold bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
            Zentry
          </h1>
        </div>
      </SidebarHeader>
      <SidebarContent>
        <SidebarGroup>
          <SidebarGroupLabel>Main</SidebarGroupLabel>
          <SidebarGroupContent>
            <SidebarMenu>
              <SidebarMenuItem>
                <SidebarMenuButton asChild isActive>
                  <Link href="/dashboard">
                    <Home className="h-4 w-4" />
                    <span>Dashboard</span>
                  </Link>
                </SidebarMenuButton>
              </SidebarMenuItem>
              <SidebarMenuItem>
                <SidebarMenuButton asChild>
                  <Link href="/dashboard/queue">
                    <Users className="h-4 w-4" />
                    <span>Queue Management</span>
                  </Link>
                </SidebarMenuButton>
              </SidebarMenuItem>
              <SidebarMenuItem>
                <SidebarMenuButton asChild>
                  <Link href="/dashboard/kiosk">
                    <Monitor className="h-4 w-4" />
                    <span>Kiosk Display</span>
                  </Link>
                </SidebarMenuButton>
              </SidebarMenuItem>
              <SidebarMenuItem>
                <SidebarMenuButton asChild>
                  <Link href="/dashboard/analytics">
                    <BarChart3 className="h-4 w-4" />
                    <span>Analytics</span>
                  </Link>
                </SidebarMenuButton>
              </SidebarMenuItem>
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>
        <SidebarGroup>
          <SidebarGroupLabel>Settings</SidebarGroupLabel>
          <SidebarGroupContent>
            <SidebarMenu>
              <SidebarMenuItem>
                <SidebarMenuButton asChild>
                  <Link href="/dashboard/institution">
                    <Building2 className="h-4 w-4" />
                    <span>Institution Settings</span>
                  </Link>
                </SidebarMenuButton>
              </SidebarMenuItem>
              <SidebarMenuItem>
                <SidebarMenuButton asChild>
                  <Link href="/dashboard/billing">
                    <CreditCard className="h-4 w-4" />
                    <span>Billing & Plans</span>
                  </Link>
                </SidebarMenuButton>
              </SidebarMenuItem>
              <SidebarMenuItem>
                <SidebarMenuButton asChild>
                  <Link href="/dashboard/notifications">
                    <Bell className="h-4 w-4" />
                    <span>Notifications</span>
                  </Link>
                </SidebarMenuButton>
              </SidebarMenuItem>
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>
      </SidebarContent>
      <SidebarFooter>
        <SidebarMenu>
          <SidebarMenuItem>
            <SidebarMenuButton asChild>
              <Link href="/help">
                <HelpCircle className="h-4 w-4" />
                <span>Help & Support</span>
              </Link>
            </SidebarMenuButton>
          </SidebarMenuItem>
          <SidebarMenuItem>
            <SidebarMenuButton asChild>
              <Link href="/auth/login">
                <LogOut className="h-4 w-4" />
                <span>Sign Out</span>
              </Link>
            </SidebarMenuButton>
          </SidebarMenuItem>
        </SidebarMenu>
      </SidebarFooter>
    </Sidebar>
  )
}

export default function InstitutionDashboard() {
  const [selectedQueue, setSelectedQueue] = useState<any>(null)
  const [smsEnabled, setSmsEnabled] = useState(true)
  const [smsTemplates, setSmsTemplates] = useState({
    welcome: "Welcome to {institution}! Your ticket #{ticket} is confirmed. Estimated wait: {wait} min.",
    reminder: "Hi {name}, you're next in line! Please be ready for service at {institution}.",
    ready: "Your turn! Please proceed to counter #{counter} for {service}. Ticket #{ticket}",
    delay: "We apologize for the delay. Your estimated wait time is now {wait} minutes. Thank you for your patience.",
  })

  const { queue, services, stats, callNext, completeService, markNoShow, updateServiceStatus } = useQueueStore()

  useEffect(() => {
    if (selectedQueue) {
      const updatedItem = queue.find((q) => q.id === selectedQueue.id)
      if (updatedItem) {
        setSelectedQueue(updatedItem)
      }
    }
  }, [queue, selectedQueue])

  const sendSMSNotification = (customer: any, type: string, additionalData?: any) => {
    if (!smsEnabled) return

    const templates = {
      welcome: smsTemplates.welcome,
      reminder: smsTemplates.reminder,
      ready: smsTemplates.ready,
      delay: smsTemplates.delay,
    }

    let message = templates[type as keyof typeof templates] || ""
    message = message
      .replace("{institution}", "Downtown Bank")
      .replace("{name}", customer.customerName)
      .replace("{ticket}", customer.ticketNumber)
      .replace("{service}", customer.service)
      .replace("{wait}", customer.estimatedWait || "5")
      .replace("{counter}", additionalData?.counter || "1")

    console.log(`[SMS] Sending to ${customer.phone}: ${message}`)
    // In production, this would integrate with SMS service like Twilio
  }

  const handleCallNext = (serviceId: string) => {
    const nextCustomer = callNext(serviceId)
    if (nextCustomer) {
      console.log(`Called next customer: ${nextCustomer.ticketNumber}`)
      sendSMSNotification(nextCustomer, "ready", { counter: "1" })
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
    <SidebarProvider>
      <AppSidebar />
      <SidebarInset>
        <div className="min-h-screen bg-background">
          <header className="flex h-16 shrink-0 items-center gap-2 border-b px-4">
            <SidebarTrigger className="-ml-1" />
            <Button variant="ghost" size="sm" asChild className="mr-2">
              <Link href="/">
                <ArrowLeft className="h-4 w-4" />
              </Link>
            </Button>
            <div className="flex items-center gap-2 flex-1">
              <h1 className="text-xl font-semibold">Queue Management Dashboard</h1>
              <Wifi className="h-5 w-5 text-accent" />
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
          </header>

          <div className="flex-1 space-y-6 p-6">
            {/* Stats Overview */}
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

            {/* Tabs */}
            <Tabs defaultValue="queue" className="space-y-6">
              <TabsList className="grid w-full grid-cols-5">
                <TabsTrigger value="queue">Current Queue</TabsTrigger>
                <TabsTrigger value="services">Service Management</TabsTrigger>
                <TabsTrigger value="sms">SMS Notifications</TabsTrigger>
                <TabsTrigger value="analytics">Analytics</TabsTrigger>
                <TabsTrigger value="history">History</TabsTrigger>
              </TabsList>

              <TabsContent value="queue" className="space-y-4">
                <div className="grid lg:grid-cols-3 gap-6">
                  {/* Queue List */}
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

                  {/* Queue Actions */}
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
                          <>
                            <Button
                              variant="outline"
                              className="w-full bg-transparent"
                              onClick={() => markNoShow(selectedQueue.id)}
                              disabled={selectedQueue.status !== "called"}
                            >
                              <XCircle className="h-4 w-4 mr-2" />
                              Mark No-Show
                            </Button>
                          </>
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

              <TabsContent value="sms" className="space-y-6">
                <div className="grid lg:grid-cols-2 gap-6">
                  {/* SMS Settings */}
                  <div className="space-y-4">
                    <Card className="bg-card border-border">
                      <CardHeader>
                        <CardTitle className="text-card-foreground flex items-center gap-2">
                          <MessageSquare className="h-5 w-5" />
                          SMS Configuration
                        </CardTitle>
                        <CardDescription>Manage automated SMS notifications for your customers</CardDescription>
                      </CardHeader>
                      <CardContent className="space-y-4">
                        <div className="flex items-center justify-between">
                          <div>
                            <p className="font-medium text-card-foreground">Enable SMS Notifications</p>
                            <p className="text-sm text-muted-foreground">Send automatic updates to customers</p>
                          </div>
                          <Button
                            variant={smsEnabled ? "default" : "outline"}
                            size="sm"
                            onClick={() => setSmsEnabled(!smsEnabled)}
                            className={smsEnabled ? "bg-primary text-primary-foreground" : ""}
                          >
                            {smsEnabled ? "Enabled" : "Disabled"}
                          </Button>
                        </div>

                        <div className="grid grid-cols-2 gap-4 pt-4">
                          <div className="text-center p-4 border border-border rounded-lg">
                            <p className="text-2xl font-bold text-accent">847</p>
                            <p className="text-sm text-muted-foreground">SMS Sent Today</p>
                          </div>
                          <div className="text-center p-4 border border-border rounded-lg">
                            <p className="text-2xl font-bold text-card-foreground">94%</p>
                            <p className="text-sm text-muted-foreground">Delivery Rate</p>
                          </div>
                        </div>
                      </CardContent>
                    </Card>

                    <Card className="bg-card border-border">
                      <CardHeader>
                        <CardTitle className="text-card-foreground">Quick Actions</CardTitle>
                      </CardHeader>
                      <CardContent className="space-y-3">
                        <Button
                          className="w-full bg-primary text-primary-foreground hover:bg-primary/90"
                          onClick={() => {
                            const waitingCustomers = queue.filter((q) => q.status === "waiting")
                            waitingCustomers.forEach((customer) => {
                              sendSMSNotification(customer, "reminder")
                            })
                          }}
                          disabled={!smsEnabled || queue.filter((q) => q.status === "waiting").length === 0}
                        >
                          <Send className="h-4 w-4 mr-2" />
                          Send Reminder to All Waiting
                        </Button>
                        <Button
                          variant="outline"
                          className="w-full bg-transparent"
                          onClick={() => {
                            const delayedCustomers = queue.filter((q) => q.status === "waiting" && q.estimatedWait > 15)
                            delayedCustomers.forEach((customer) => {
                              sendSMSNotification(customer, "delay")
                            })
                          }}
                          disabled={!smsEnabled}
                        >
                          <AlertCircle className="h-4 w-4 mr-2" />
                          Send Delay Notifications
                        </Button>
                      </CardContent>
                    </Card>
                  </div>

                  {/* SMS Templates */}
                  <div className="space-y-4">
                    <Card className="bg-card border-border">
                      <CardHeader>
                        <CardTitle className="text-card-foreground">Message Templates</CardTitle>
                        <CardDescription>Customize automated messages sent to customers</CardDescription>
                      </CardHeader>
                      <CardContent className="space-y-4">
                        <div className="space-y-3">
                          <div>
                            <label className="text-sm font-medium text-card-foreground">Welcome Message</label>
                            <textarea
                              className="w-full mt-1 p-2 border border-border rounded-md bg-background text-card-foreground text-sm"
                              rows={2}
                              value={smsTemplates.welcome}
                              onChange={(e) => setSmsTemplates({ ...smsTemplates, welcome: e.target.value })}
                            />
                          </div>
                          <div>
                            <label className="text-sm font-medium text-card-foreground">Ready Notification</label>
                            <textarea
                              className="w-full mt-1 p-2 border border-border rounded-md bg-background text-card-foreground text-sm"
                              rows={2}
                              value={smsTemplates.ready}
                              onChange={(e) => setSmsTemplates({ ...smsTemplates, ready: e.target.value })}
                            />
                          </div>
                          <div>
                            <label className="text-sm font-medium text-card-foreground">Reminder Message</label>
                            <textarea
                              className="w-full mt-1 p-2 border border-border rounded-md bg-background text-card-foreground text-sm"
                              rows={2}
                              value={smsTemplates.reminder}
                              onChange={(e) => setSmsTemplates({ ...smsTemplates, reminder: e.target.value })}
                            />
                          </div>
                          <div>
                            <label className="text-sm font-medium text-card-foreground">Delay Notification</label>
                            <textarea
                              className="w-full mt-1 p-2 border border-border rounded-md bg-background text-card-foreground text-sm"
                              rows={2}
                              value={smsTemplates.delay}
                              onChange={(e) => setSmsTemplates({ ...smsTemplates, delay: e.target.value })}
                            />
                          </div>
                        </div>
                        <div className="pt-2">
                          <p className="text-xs text-muted-foreground">
                            Available variables: {"{name}"}, {"{ticket}"}, {"{service}"}, {"{wait}"}, {"{institution}"},{" "}
                            {"{counter}"}
                          </p>
                        </div>
                      </CardContent>
                    </Card>

                    {/* Problems Solved & How It Works */}
                    <Card className="bg-gradient-to-br from-primary/5 to-accent/5 border-primary/20">
                      <CardHeader>
                        <CardTitle className="text-card-foreground flex items-center gap-2">
                          <Phone className="h-5 w-5 text-primary" />
                          SMS Notifications Feature
                        </CardTitle>
                      </CardHeader>
                      <CardContent className="space-y-4">
                        <div>
                          <h4 className="font-semibold text-card-foreground mb-2">Problems Solved:</h4>
                          <ul className="text-sm text-muted-foreground space-y-1 list-disc list-inside">
                            <li>Reduces customer anxiety about wait times</li>
                            <li>Prevents customers from leaving the premises</li>
                            <li>Minimizes missed appointments and no-shows</li>
                            <li>Improves customer satisfaction and experience</li>
                            <li>Reduces staff workload for manual updates</li>
                          </ul>
                        </div>
                        <div>
                          <h4 className="font-semibold text-card-foreground mb-2">How It Works:</h4>
                          <ul className="text-sm text-muted-foreground space-y-1 list-disc list-inside">
                            <li>Customers provide phone numbers during check-in</li>
                            <li>Automated messages sent at key queue milestones</li>
                            <li>Real-time updates on wait times and position</li>
                            <li>Customizable templates for different scenarios</li>
                            <li>Integration with major SMS providers (Twilio, etc.)</li>
                            <li>Delivery tracking and analytics included</li>
                          </ul>
                        </div>
                      </CardContent>
                    </Card>
                  </div>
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
      </SidebarInset>
    </SidebarProvider>
  )
}
