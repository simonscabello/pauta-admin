import { keepPreviousData, useQuery } from '@tanstack/react-query'
import { apiRequest } from '../../lib/api'

/// Uma linha de `GET /admin/content-reports`: o "Denunciar" do app. O alvo vem
/// resolvido como está hoje; `null` quando a música ou a conta já não existe.
export interface ContentReport {
  id: string
  kind: 'CATALOG_SONG' | 'PROFILE_PHOTO'
  reason: string | null
  createdAt: string
  reporter: { id: string; name: string; email: string } | null
  song: { id: string; title: string; artist: string | null; team: { id: string; name: string } } | null
  user: { id: string; name: string; email: string; avatarUrl: string | null } | null
}

export interface ContentReportsPage {
  items: ContentReport[]
  total: number
  page: number
  limit: number
}

export function useContentReports(page: number) {
  return useQuery({
    queryKey: ['admin', 'content-reports', page],
    queryFn: () => apiRequest<ContentReportsPage>(`/admin/content-reports?page=${page}&limit=20`),
    placeholderData: keepPreviousData,
  })
}
