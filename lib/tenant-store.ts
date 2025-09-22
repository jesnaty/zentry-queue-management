"use client"

import { create } from "zustand"
import { persist } from "zustand/middleware"

export interface Institution {
  id: string
  name: string
  type: "bank" | "hospital" | "government" | "retail" | "other"
  address: string
  phone: string
  email: string
  logo?: string
  primaryColor: string
  secondaryColor: string
  timezone: string
  operatingHours: {
    monday: { open: string; close: string; closed: boolean }
    tuesday: { open: string; close: string; closed: boolean }
    wednesday: { open: string; close: string; closed: boolean }
    thursday: { open: string; close: string; closed: boolean }
    friday: { open: string; close: string; closed: boolean }
    saturday: { open: string; close: string; closed: boolean }
    sunday: { open: string; close: string; closed: boolean }
  }
  settings: {
    maxQueueSize: number
    estimatedServiceTime: number
    allowPriority: boolean
    requireCustomerInfo: boolean
    enableNotifications: boolean
    autoCallNext: boolean
  }
  createdAt: string
  isActive: boolean
}

export interface TenantUser {
  id: string
  institutionId: string
  name: string
  email: string
  role: "admin" | "staff" | "manager"
  permissions: string[]
  isActive: boolean
}

interface TenantStore {
  // Current tenant context
  currentInstitution: Institution | null
  currentUser: TenantUser | null

  // All institutions (for demo purposes)
  institutions: Institution[]

  // Actions
  setCurrentInstitution: (institution: Institution) => void
  setCurrentUser: (user: TenantUser) => void
  createInstitution: (data: Omit<Institution, "id" | "createdAt" | "isActive">) => Institution
  updateInstitution: (id: string, updates: Partial<Institution>) => void
  getInstitutionBySlug: (slug: string) => Institution | null

  // Multi-tenant utilities
  getTenantTheme: () => { primary: string; secondary: string }
  isOperatingHours: () => boolean
}

// Demo institutions
const demoInstitutions: Institution[] = [
  {
    id: "downtown-bank",
    name: "Downtown Community Bank",
    type: "bank",
    address: "123 Main Street, City Center",
    phone: "+1 (555) 123-4567",
    email: "info@downtownbank.com",
    primaryColor: "#1f2937",
    secondaryColor: "#8b5cf6",
    timezone: "America/New_York",
    operatingHours: {
      monday: { open: "09:00", close: "17:00", closed: false },
      tuesday: { open: "09:00", close: "17:00", closed: false },
      wednesday: { open: "09:00", close: "17:00", closed: false },
      thursday: { open: "09:00", close: "17:00", closed: false },
      friday: { open: "09:00", close: "18:00", closed: false },
      saturday: { open: "09:00", close: "13:00", closed: false },
      sunday: { open: "00:00", close: "00:00", closed: true },
    },
    settings: {
      maxQueueSize: 50,
      estimatedServiceTime: 15,
      allowPriority: true,
      requireCustomerInfo: true,
      enableNotifications: true,
      autoCallNext: false,
    },
    createdAt: "2024-01-01T00:00:00Z",
    isActive: true,
  },
  {
    id: "city-hospital",
    name: "City General Hospital",
    type: "hospital",
    address: "456 Health Avenue, Medical District",
    phone: "+1 (555) 987-6543",
    email: "appointments@cityhospital.com",
    primaryColor: "#059669",
    secondaryColor: "#3b82f6",
    timezone: "America/New_York",
    operatingHours: {
      monday: { open: "08:00", close: "20:00", closed: false },
      tuesday: { open: "08:00", close: "20:00", closed: false },
      wednesday: { open: "08:00", close: "20:00", closed: false },
      thursday: { open: "08:00", close: "20:00", closed: false },
      friday: { open: "08:00", close: "20:00", closed: false },
      saturday: { open: "09:00", close: "17:00", closed: false },
      sunday: { open: "10:00", close: "16:00", closed: false },
    },
    settings: {
      maxQueueSize: 100,
      estimatedServiceTime: 20,
      allowPriority: true,
      requireCustomerInfo: true,
      enableNotifications: true,
      autoCallNext: true,
    },
    createdAt: "2024-01-01T00:00:00Z",
    isActive: true,
  },
  {
    id: "dmv-office",
    name: "Department of Motor Vehicles",
    type: "government",
    address: "789 Government Plaza, Civic Center",
    phone: "+1 (555) 456-7890",
    email: "services@dmv.gov",
    primaryColor: "#dc2626",
    secondaryColor: "#f59e0b",
    timezone: "America/New_York",
    operatingHours: {
      monday: { open: "08:30", close: "16:30", closed: false },
      tuesday: { open: "08:30", close: "16:30", closed: false },
      wednesday: { open: "08:30", close: "16:30", closed: false },
      thursday: { open: "08:30", close: "16:30", closed: false },
      friday: { open: "08:30", close: "16:30", closed: false },
      saturday: { open: "00:00", close: "00:00", closed: true },
      sunday: { open: "00:00", close: "00:00", closed: true },
    },
    settings: {
      maxQueueSize: 75,
      estimatedServiceTime: 25,
      allowPriority: false,
      requireCustomerInfo: true,
      enableNotifications: false,
      autoCallNext: false,
    },
    createdAt: "2024-01-01T00:00:00Z",
    isActive: true,
  },
]

export const useTenantStore = create<TenantStore>()(
  persist(
    (set, get) => ({
      currentInstitution: null,
      currentUser: null,
      institutions: demoInstitutions,

      setCurrentInstitution: (institution) => {
        set({ currentInstitution: institution })

        // Apply tenant-specific CSS variables
        if (typeof document !== "undefined") {
          const root = document.documentElement
          root.style.setProperty("--color-primary", institution.primaryColor)
          root.style.setProperty("--color-accent", institution.secondaryColor)
        }
      },

      setCurrentUser: (user) => {
        set({ currentUser: user })
      },

      createInstitution: (data) => {
        const newInstitution: Institution = {
          ...data,
          id: data.name.toLowerCase().replace(/\s+/g, "-"),
          createdAt: new Date().toISOString(),
          isActive: true,
        }

        set((state) => ({
          institutions: [...state.institutions, newInstitution],
        }))

        return newInstitution
      },

      updateInstitution: (id, updates) => {
        set((state) => ({
          institutions: state.institutions.map((inst) => (inst.id === id ? { ...inst, ...updates } : inst)),
          currentInstitution:
            state.currentInstitution?.id === id
              ? { ...state.currentInstitution, ...updates }
              : state.currentInstitution,
        }))
      },

      getInstitutionBySlug: (slug) => {
        const state = get()
        return state.institutions.find((inst) => inst.id === slug) || null
      },

      getTenantTheme: () => {
        const state = get()
        return {
          primary: state.currentInstitution?.primaryColor || "#1f2937",
          secondary: state.currentInstitution?.secondaryColor || "#8b5cf6",
        }
      },

      isOperatingHours: () => {
        const state = get()
        if (!state.currentInstitution) return false

        const now = new Date()
        const dayName = now.toLocaleLowerCase().substring(0, 3) as keyof typeof state.currentInstitution.operatingHours
        const todayHours = state.currentInstitution.operatingHours[dayName]

        if (todayHours.closed) return false

        const currentTime = now.toTimeString().substring(0, 5)
        return currentTime >= todayHours.open && currentTime <= todayHours.close
      },
    }),
    {
      name: "tenant-storage",
      partialize: (state) => ({
        currentInstitution: state.currentInstitution,
        currentUser: state.currentUser,
      }),
    },
  ),
)
