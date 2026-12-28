import { useQuery } from '@tanstack/react-query'
import { fetchCategories, shouldRetryQuery } from '@/lib/api'
import { useAuth } from '@/lib/auth-context'

export function useCategories() {
  const { token } = useAuth()
  return useQuery({
    queryKey: ['categories'],
    queryFn: () => fetchCategories(token as string),
    enabled: Boolean(token),
    staleTime: 5 * 60 * 1000,
    retry: shouldRetryQuery,
  })
}
