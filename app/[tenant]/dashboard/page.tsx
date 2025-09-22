"use client"

import { useEffect } from "react"
import { useParams, useRouter } from "next/navigation"
import { useTenantStore } from "@/lib/tenant-store"
import InstitutionDashboard from "@/components/institution-dashboard"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { AlertCircle } from "lucide-react"

export default function TenantDashboardPage() {
  const params = useParams()
  const router = useRouter()
  const { getInstitutionBySlug, setCurrentInstitution, currentInstitution } = useTenantStore()

  const tenantSlug = params.tenant as string

  useEffect(() => {
    if (tenantSlug) {
      const institution = getInstitutionBySlug(tenantSlug)
      if (institution) {
        setCurrentInstitution(institution)
      }
    }
  }, [tenantSlug, getInstitutionBySlug, setCurrentInstitution])

  if (!currentInstitution) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center p-4">
        <Card className="max-w-md w-full">
          <CardHeader className="text-center">
            <AlertCircle className="h-12 w-12 text-destructive mx-auto mb-4" />
            <CardTitle>Institution Not Found</CardTitle>
          </CardHeader>
          <CardContent className="text-center space-y-4">
            <p className="text-muted-foreground">The institution "{tenantSlug}" could not be found or is not active.</p>
            <Button onClick={() => router.push("/")}>Go to Home</Button>
          </CardContent>
        </Card>
      </div>
    )
  }

  return <InstitutionDashboard />
}
