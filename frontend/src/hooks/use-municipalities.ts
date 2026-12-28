import { useQuery } from '@tanstack/react-query'
import { fetchMunicipalities, shouldRetryQuery } from '@/lib/api'
import { useAuth } from '@/lib/auth-context'

export function useMunicipalities() {
  const { token } = useAuth()
  return useQuery({
    queryKey: ['municipalities'],
    queryFn: () => fetchMunicipalities(token as string),
    enabled: Boolean(token),
    staleTime: 60 * 1000,
    retry: shouldRetryQuery,
  })
}
