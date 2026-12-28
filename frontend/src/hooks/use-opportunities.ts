import { useQuery } from '@tanstack/react-query'
import { fetchOpportunities, fetchOpportunity, shouldRetryQuery } from '@/lib/api'
import { useAuth } from '@/lib/auth-context'
import type { OpportunityListFilters } from '@/types/api'

export function useOpportunities(filters: OpportunityListFilters) {
  const { token } = useAuth()
  return useQuery({
    queryKey: ['opportunities', filters],
    queryFn: () => fetchOpportunities(filters, token as string),
    enabled: Boolean(token),
    retry: shouldRetryQuery,
  })
}

export function useOpportunity(id: string | undefined) {
  const { token } = useAuth()
  return useQuery({
    queryKey: ['opportunity', id],
    queryFn: () => fetchOpportunity(id as string, token as string),
    enabled: Boolean(id && token),
    retry: shouldRetryQuery,
  })
}
