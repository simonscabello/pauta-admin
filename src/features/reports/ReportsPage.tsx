import { Link, useSearchParams } from 'react-router'
import { ErrorState, Notice } from '../../components/Feedback'
import { Pagination } from '../../components/ListControls'
import { PageHeader } from '../../components/PageHeader'
import { API_BASE_URL } from '../../lib/config'
import { formatDateTime } from '../../lib/format'
import { parsePage } from '../../lib/params'
import { useContentReports, type ContentReport } from './api'

const linkClass = 'text-ink hover:text-brand'

/// As denúncias do app (música do catálogo e foto de perfil), mais novas
/// primeiro. Só leitura: tirar o conteúdo do ar ainda é à mão, no banco.
export function ReportsPage() {
  const [params, setParams] = useSearchParams()
  const page = parsePage(params.get('page'))
  const query = useContentReports(page)

  function goToPage(next: number) {
    setParams((current) => {
      const updated = new URLSearchParams(current)
      if (next <= 1) updated.delete('page')
      else updated.set('page', String(next))
      return updated
    })
  }

  return (
    <>
      <PageHeader title="Denúncias" description="Músicas do catálogo e fotos de perfil denunciadas pelo app." />

      {query.isPending ? (
        <div className="h-24 animate-pulse rounded-xl border border-line bg-surface" role="status">
          <span className="sr-only">Carregando as denúncias…</span>
        </div>
      ) : query.isError ? (
        <ErrorState
          title="Não foi possível carregar as denúncias"
          message={query.error.message}
          onRetry={() => void query.refetch()}
        />
      ) : query.data.items.length === 0 ? (
        <Notice title="Nenhuma denúncia.">As denúncias feitas no app aparecem aqui.</Notice>
      ) : (
        <>
          <ol className="divide-y divide-line rounded-xl border border-line bg-surface">
            {query.data.items.map((report) => (
              <ReportRow key={report.id} report={report} />
            ))}
          </ol>
          <Pagination data={query.data} onPage={goToPage} />
        </>
      )}
    </>
  )
}

function ReportRow({ report }: { report: ContentReport }) {
  return (
    <li className="flex gap-3 px-4 py-3">
      {report.user?.avatarUrl && (
        <img
          src={`${API_BASE_URL}${report.user.avatarUrl}`}
          alt={`Foto de ${report.user.name}`}
          className="size-14 shrink-0 rounded-lg object-cover"
        />
      )}
      <div className="min-w-0 flex-1">
        <div className="flex flex-wrap items-baseline justify-between gap-x-3 gap-y-0.5">
          <p className="text-sm font-medium text-ink">
            {report.kind === 'CATALOG_SONG' ? 'Música do catálogo' : 'Foto de perfil'}
            {' · '}
            <Target report={report} />
          </p>
          <time dateTime={report.createdAt} className="text-xs text-muted tabular-nums">
            {formatDateTime(report.createdAt)}
          </time>
        </div>
        {report.reason && <p className="mt-1 text-sm text-ink">“{report.reason}”</p>}
        <p className="mt-0.5 text-sm text-muted">
          por{' '}
          {report.reporter ? (
            <Link to={`/usuarios/${report.reporter.id}`} className={linkClass}>
              {report.reporter.name}
            </Link>
          ) : (
            'conta excluída'
          )}
        </p>
      </div>
    </li>
  )
}

function Target({ report }: { report: ContentReport }) {
  if (report.song) {
    return (
      <>
        {report.song.title}
        {report.song.artist && ` (${report.song.artist})`}, de{' '}
        <Link to={`/equipes/${report.song.team.id}`} className={linkClass}>
          {report.song.team.name}
        </Link>
      </>
    )
  }
  if (report.user) {
    return (
      <Link to={`/usuarios/${report.user.id}`} className={linkClass}>
        {report.user.name}
      </Link>
    )
  }
  return <span className="text-muted">já não existe</span>
}
