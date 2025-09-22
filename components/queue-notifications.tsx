"use client"

import { useEffect, useState } from "react"
import { useQueueStore } from "@/lib/queue-store"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Bell, X, Volume2 } from "lucide-react"

interface Notification {
  id: string
  type: "called" | "ready" | "completed" | "delayed"
  ticketNumber: string
  message: string
  timestamp: string
}

export function QueueNotifications() {
  const [notifications, setNotifications] = useState<Notification[]>([])
  const [isVisible, setIsVisible] = useState(false)
  const queue = useQueueStore((state) => state.queue)

  useEffect(() => {
    const unsubscribe = useQueueStore.subscribe(
      (state) => state.queue,
      (newQueue, prevQueue) => {
        // Detect status changes
        newQueue.forEach((newItem) => {
          const prevItem = prevQueue.find((p) => p.id === newItem.id)

          if (prevItem && prevItem.status !== newItem.status) {
            let notification: Notification | null = null

            switch (newItem.status) {
              case "called":
                notification = {
                  id: Math.random().toString(36).substr(2, 9),
                  type: "called",
                  ticketNumber: newItem.ticketNumber,
                  message: `${newItem.ticketNumber} - ${newItem.customerName}, please proceed to ${newItem.service}`,
                  timestamp: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }),
                }
                break
              case "serving":
                notification = {
                  id: Math.random().toString(36).substr(2, 9),
                  type: "ready",
                  ticketNumber: newItem.ticketNumber,
                  message: `${newItem.ticketNumber} is now being served`,
                  timestamp: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }),
                }
                break
              case "completed":
                notification = {
                  id: Math.random().toString(36).substr(2, 9),
                  type: "completed",
                  ticketNumber: newItem.ticketNumber,
                  message: `Service completed for ${newItem.ticketNumber}`,
                  timestamp: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }),
                }
                break
            }

            if (notification) {
              setNotifications((prev) => [notification!, ...prev.slice(0, 4)]) // Keep last 5
              setIsVisible(true)

              // Play notification sound (simulated)
              if (notification.type === "called") {
                console.log(`🔔 ANNOUNCEMENT: ${notification.message}`)
              }

              // Auto-hide after 10 seconds
              setTimeout(() => {
                setNotifications((prev) => prev.filter((n) => n.id !== notification!.id))
              }, 10000)
            }
          }
        })
      },
    )

    return unsubscribe
  }, [])

  const clearNotification = (id: string) => {
    setNotifications((prev) => prev.filter((n) => n.id !== id))
  }

  const clearAll = () => {
    setNotifications([])
    setIsVisible(false)
  }

  if (notifications.length === 0) return null

  return (
    <div className="fixed top-4 right-4 z-50 space-y-2 max-w-sm">
      <div className="flex items-center justify-between mb-2">
        <Badge variant="secondary" className="bg-accent/10 text-accent">
          <Bell className="h-3 w-3 mr-1" />
          Live Updates
        </Badge>
        <Button variant="ghost" size="sm" onClick={clearAll}>
          <X className="h-4 w-4" />
        </Button>
      </div>

      {notifications.map((notification) => (
        <Card key={notification.id} className="bg-card border-border shadow-lg animate-in slide-in-from-right">
          <CardContent className="p-4">
            <div className="flex items-start justify-between gap-2">
              <div className="flex-1">
                <div className="flex items-center gap-2 mb-1">
                  <Badge
                    variant="secondary"
                    className={
                      notification.type === "called"
                        ? "bg-blue-100 text-blue-800"
                        : notification.type === "ready"
                          ? "bg-green-100 text-green-800"
                          : "bg-gray-100 text-gray-800"
                    }
                  >
                    {notification.ticketNumber}
                  </Badge>
                  {notification.type === "called" && <Volume2 className="h-4 w-4 text-blue-600" />}
                </div>
                <p className="text-sm text-card-foreground">{notification.message}</p>
                <p className="text-xs text-muted-foreground mt-1">{notification.timestamp}</p>
              </div>
              <Button variant="ghost" size="sm" onClick={() => clearNotification(notification.id)}>
                <X className="h-3 w-3" />
              </Button>
            </div>
          </CardContent>
        </Card>
      ))}
    </div>
  )
}
