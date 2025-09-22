"use client"

import { create } from "zustand"
import { subscribeWithSelector } from "zustand/middleware"

export interface QueueItem {
  id: string
  ticketNumber: string
  customerName: string
  customerPhone: string
  customerEmail?: string
  service: string
  serviceId: string
  checkInTime: string
  estimatedWait: number
  actualWait?: number
  status: "waiting" | "called" | "serving" | "completed" | "no-show"
  priority: "normal" | "high"
  position: number
  calledAt?: string
  completedAt?: string
}

export interface Service {
  id: string
  name: string
  description: string
  estimatedWait: number
  currentQueue: number
  totalServed: number
  avgWaitTime: number
  status: "active" | "paused" | "closed"
  staffMember?: string
}

export interface QueueStats {
  totalInQueue: number
  totalServedToday: number
  avgWaitTime: number
  efficiency: number
  peakHour: string
}

interface QueueStore {
  // State
  queue: QueueItem[]
  services: Service[]
  stats: QueueStats
  currentTicketNumber: number

  // Actions
  addToQueue: (customerInfo: { name: string; phone: string; email?: string }, serviceId: string) => QueueItem
  callNext: (serviceId: string) => QueueItem | null
  completeService: (queueId: string) => void
  markNoShow: (queueId: string) => void
  updateServiceStatus: (serviceId: string, status: "active" | "paused" | "closed") => void
  getQueuePosition: (queueId: string) => number
  getEstimatedWait: (queueId: string) => number

  // Real-time updates
  simulateRealTimeUpdates: () => void
  stopSimulation: () => void
}

// Mock initial data
const initialServices: Service[] = [
  {
    id: "1",
    name: "Account Services",
    description: "Open accounts, deposits, withdrawals",
    estimatedWait: 15,
    currentQueue: 8,
    totalServed: 23,
    avgWaitTime: 15,
    status: "active",
    staffMember: "Sarah Johnson",
  },
  {
    id: "2",
    name: "Loan Services",
    description: "Personal loans, mortgages, credit applications",
    estimatedWait: 25,
    currentQueue: 5,
    totalServed: 12,
    avgWaitTime: 25,
    status: "active",
    staffMember: "Mike Davis",
  },
  {
    id: "3",
    name: "Investment Advisory",
    description: "Portfolio management, financial planning",
    estimatedWait: 35,
    currentQueue: 3,
    totalServed: 8,
    avgWaitTime: 35,
    status: "paused",
  },
  {
    id: "4",
    name: "Business Banking",
    description: "Corporate accounts, business loans",
    estimatedWait: 0,
    currentQueue: 0,
    totalServed: 0,
    avgWaitTime: 0,
    status: "closed",
  },
]

const initialQueue: QueueItem[] = [
  {
    id: "1",
    ticketNumber: "A101",
    customerName: "John Smith",
    customerPhone: "+1234567890",
    service: "Account Services",
    serviceId: "1",
    checkInTime: "09:15 AM",
    estimatedWait: 5,
    status: "called",
    priority: "normal",
    position: 1,
    calledAt: "09:45 AM",
  },
  {
    id: "2",
    ticketNumber: "A102",
    customerName: "Sarah Johnson",
    customerPhone: "+1234567891",
    service: "Loan Services",
    serviceId: "2",
    checkInTime: "09:20 AM",
    estimatedWait: 12,
    status: "waiting",
    priority: "high",
    position: 1,
  },
  {
    id: "3",
    ticketNumber: "A103",
    customerName: "Mike Davis",
    customerPhone: "+1234567892",
    service: "Account Services",
    serviceId: "1",
    checkInTime: "09:25 AM",
    estimatedWait: 18,
    status: "waiting",
    priority: "normal",
    position: 2,
  },
]

let simulationInterval: NodeJS.Timeout | null = null

export const useQueueStore = create<QueueStore>()(
  subscribeWithSelector((set, get) => ({
    // Initial state
    queue: initialQueue,
    services: initialServices,
    stats: {
      totalInQueue: 16,
      totalServedToday: 43,
      avgWaitTime: 18,
      efficiency: 94,
      peakHour: "10:00 - 11:00 AM",
    },
    currentTicketNumber: 104,

    // Actions
    addToQueue: (customerInfo, serviceId) => {
      const state = get()
      const service = state.services.find((s) => s.id === serviceId)
      if (!service || service.status === "closed") {
        throw new Error("Service not available")
      }

      const ticketNumber = `A${state.currentTicketNumber}`
      const position = state.queue.filter((q) => q.serviceId === serviceId && q.status === "waiting").length + 1

      const newQueueItem: QueueItem = {
        id: Math.random().toString(36).substr(2, 9),
        ticketNumber,
        customerName: customerInfo.name,
        customerPhone: customerInfo.phone,
        customerEmail: customerInfo.email,
        service: service.name,
        serviceId,
        checkInTime: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }),
        estimatedWait: service.estimatedWait + (position - 1) * 3,
        status: "waiting",
        priority: "normal",
        position,
      }

      set((state) => ({
        queue: [...state.queue, newQueueItem],
        currentTicketNumber: state.currentTicketNumber + 1,
        services: state.services.map((s) => (s.id === serviceId ? { ...s, currentQueue: s.currentQueue + 1 } : s)),
        stats: {
          ...state.stats,
          totalInQueue: state.stats.totalInQueue + 1,
        },
      }))

      return newQueueItem
    },

    callNext: (serviceId) => {
      const state = get()
      const nextCustomer = state.queue
        .filter((q) => q.serviceId === serviceId && q.status === "waiting")
        .sort((a, b) => {
          if (a.priority === "high" && b.priority === "normal") return -1
          if (a.priority === "normal" && b.priority === "high") return 1
          return a.position - b.position
        })[0]

      if (!nextCustomer) return null

      set((state) => ({
        queue: state.queue.map((q) =>
          q.id === nextCustomer.id
            ? {
                ...q,
                status: "called",
                calledAt: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }),
              }
            : q,
        ),
      }))

      // Auto-advance to serving after 30 seconds (simulated)
      setTimeout(() => {
        set((state) => ({
          queue: state.queue.map((q) =>
            q.id === nextCustomer.id && q.status === "called" ? { ...q, status: "serving" } : q,
          ),
        }))
      }, 3000) // 3 seconds for demo

      return nextCustomer
    },

    completeService: (queueId) => {
      const state = get()
      const queueItem = state.queue.find((q) => q.id === queueId)
      if (!queueItem) return

      const actualWait = Math.floor(Math.random() * 10) + queueItem.estimatedWait - 5

      set((state) => ({
        queue: state.queue.map((q) =>
          q.id === queueId
            ? {
                ...q,
                status: "completed",
                completedAt: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }),
                actualWait: Math.max(1, actualWait),
              }
            : q,
        ),
        services: state.services.map((s) =>
          s.id === queueItem.serviceId
            ? {
                ...s,
                currentQueue: Math.max(0, s.currentQueue - 1),
                totalServed: s.totalServed + 1,
                avgWaitTime: Math.round((s.avgWaitTime + actualWait) / 2),
              }
            : s,
        ),
        stats: {
          ...state.stats,
          totalInQueue: state.stats.totalInQueue - 1,
          totalServedToday: state.stats.totalServedToday + 1,
          avgWaitTime: Math.round((state.stats.avgWaitTime + actualWait) / 2),
        },
      }))

      // Update positions for remaining customers
      setTimeout(() => {
        set((state) => ({
          queue: state.queue.map((q) => {
            if (q.serviceId === queueItem.serviceId && q.status === "waiting" && q.position > queueItem.position) {
              return { ...q, position: q.position - 1, estimatedWait: Math.max(1, q.estimatedWait - 3) }
            }
            return q
          }),
        }))
      }, 100)
    },

    markNoShow: (queueId) => {
      const state = get()
      const queueItem = state.queue.find((q) => q.id === queueId)
      if (!queueItem) return

      set((state) => ({
        queue: state.queue.map((q) => (q.id === queueId ? { ...q, status: "no-show" } : q)),
        services: state.services.map((s) =>
          s.id === queueItem.serviceId ? { ...s, currentQueue: Math.max(0, s.currentQueue - 1) } : s,
        ),
        stats: {
          ...state.stats,
          totalInQueue: state.stats.totalInQueue - 1,
        },
      }))
    },

    updateServiceStatus: (serviceId, status) => {
      set((state) => ({
        services: state.services.map((s) => (s.id === serviceId ? { ...s, status } : s)),
      }))
    },

    getQueuePosition: (queueId) => {
      const state = get()
      const queueItem = state.queue.find((q) => q.id === queueId)
      if (!queueItem || queueItem.status !== "waiting") return 0

      return (
        state.queue
          .filter((q) => q.serviceId === queueItem.serviceId && q.status === "waiting")
          .sort((a, b) => {
            if (a.priority === "high" && b.priority === "normal") return -1
            if (a.priority === "normal" && b.priority === "high") return 1
            return a.position - b.position
          })
          .findIndex((q) => q.id === queueId) + 1
      )
    },

    getEstimatedWait: (queueId) => {
      const state = get()
      const position = state.getQueuePosition(queueId)
      const queueItem = state.queue.find((q) => q.id === queueId)
      if (!queueItem) return 0

      const service = state.services.find((s) => s.id === queueItem.serviceId)
      if (!service) return 0

      return Math.max(1, service.avgWaitTime + (position - 1) * 3)
    },

    simulateRealTimeUpdates: () => {
      if (simulationInterval) return

      simulationInterval = setInterval(() => {
        const state = get()

        // Randomly complete services
        const servingCustomers = state.queue.filter((q) => q.status === "serving")
        if (servingCustomers.length > 0 && Math.random() < 0.3) {
          const randomCustomer = servingCustomers[Math.floor(Math.random() * servingCustomers.length)]
          state.completeService(randomCustomer.id)
        }

        // Randomly call next customers
        const activeServices = state.services.filter((s) => s.status === "active")
        activeServices.forEach((service) => {
          const hasServingCustomer = state.queue.some((q) => q.serviceId === service.id && q.status === "serving")
          const hasCalledCustomer = state.queue.some((q) => q.serviceId === service.id && q.status === "called")

          if (!hasServingCustomer && !hasCalledCustomer && Math.random() < 0.2) {
            state.callNext(service.id)
          }
        })

        // Update estimated wait times
        set((state) => ({
          queue: state.queue.map((q) => {
            if (q.status === "waiting") {
              const newEstimate = state.getEstimatedWait(q.id)
              return { ...q, estimatedWait: newEstimate }
            }
            return q
          }),
        }))
      }, 5000) // Update every 5 seconds
    },

    stopSimulation: () => {
      if (simulationInterval) {
        clearInterval(simulationInterval)
        simulationInterval = null
      }
    },
  })),
)

// Auto-start simulation
if (typeof window !== "undefined") {
  setTimeout(() => {
    useQueueStore.getState().simulateRealTimeUpdates()
  }, 1000)
}
