import { useState, useMemo } from 'react'
import useSWR from 'swr'
import { ChevronDown, CheckCircle2, Circle, MapPin, Link2 } from 'lucide-react'
import { API, fetcher } from '../lib/api'
import { ROADMAPS } from '../lib/roadmap'
import { cn } from '../lib/utils'
import ZoneTask from './ZoneTask'

// Couleur de la barre de progression selon le % moyen de maîtrise de la zone.
const progressColor = (pct) => {
  if (pct >= 80) return 'bg-emerald-500'
  if (pct >= 40) return 'bg-blue-500'
  if (pct > 0) return 'bg-amber-500'
  return 'bg-[var(--color-border)]'
}

export default function Roadmap() {
  const { data: rawNotes } = useSWR(`${API}/feynman`, fetcher, { refreshInterval: 10000 })
  const [openZoneId, setOpenZoneId] = useState(null)
  const [roadmapId, setRoadmapId] = useState(ROADMAPS[0].id)
  const roadmap = ROADMAPS.find((r) => r.id === roadmapId) ?? ROADMAPS[0]

  // Une note par topic — le seed upsert garantit l'unicité du topic en base.
  const notesByTopic = useMemo(() => {
    const map = {}
    for (const n of rawNotes || []) map[n.topic] = n
    return map
  }, [rawNotes])

  const zones = useMemo(() => {
    return roadmap.zones.map((zone) => {
      const notes = zone.topics.map((t) => notesByTopic[t]).filter(Boolean)
      const found = notes.length
      const total = zone.topics.length
      const avgMastery = found ? Math.round(notes.reduce((s, n) => s + (n.mastery_level || 0), 0) / found) : 0
      const reviewedCount = notes.filter((n) => n.review_status === 'reviewed').length
      return { ...zone, found, total, avgMastery, reviewedCount }
    })
  }, [notesByTopic, roadmap])

  // La première zone pas encore totalement maîtrisée — repère visuel "tu es ici", pas un verrou.
  const currentZoneId = zones.find((z) => z.avgMastery < 80)?.id ?? null

  return (
    <div className="space-y-5 px-5 py-4 pb-24">
      <div>
        <h1 className="text-2xl font-bold tracking-tight text-[var(--color-foreground)]">{roadmap.title}</h1>
        <p className="text-sm text-[var(--color-muted-foreground)] mt-0.5">
          Ordre de progression recommandé — libre à toi de le suivre ou non.
        </p>
      </div>

      <div className="flex gap-2">
        {ROADMAPS.map((r) => (
          <button
            key={r.id}
            onClick={() => { setRoadmapId(r.id); setOpenZoneId(null) }}
            className={cn(
              'px-3 py-1.5 rounded-full text-[12px] font-semibold border transition-colors',
              r.id === roadmap.id
                ? 'border-[#007AFF]/40 bg-[#007AFF]/10 text-[#007AFF]'
                : 'border-[var(--color-border)] text-[var(--color-muted-foreground)]'
            )}
          >
            {r.title.replace('Roadmap ', '')}
          </button>
        ))}
      </div>

      <div className="space-y-2.5">
        {zones.map((zone) => {
          const isOpen = openZoneId === zone.id
          const isCurrent = zone.id === currentZoneId
          const pct = zone.total ? Math.round((zone.reviewedCount / zone.total) * 100) : 0

          return (
            <div key={zone.id}>
              {/* Fil conducteur — comment cette zone se rattache à ce qui précède (effet lego) */}
              {zone.transition && (
                <div className="flex items-start gap-2 px-2 py-2 ml-3 border-l-2 border-dashed border-[var(--color-border)]">
                  <Link2 className="w-3 h-3 text-[var(--color-muted-foreground)] flex-shrink-0 mt-0.5 -ml-[7px] bg-[var(--color-background)]" />
                  <p className="text-[11px] leading-snug text-[var(--color-muted-foreground)] italic">
                    {zone.transition}
                  </p>
                </div>
              )}
              <ZoneTask zoneId={zone.id} />
              <div
                className={cn(
                  'rounded-2xl border overflow-hidden transition-colors',
                  isCurrent
                    ? 'border-[#007AFF]/40 bg-[#007AFF]/5'
                    : 'border-[var(--color-border)] bg-[var(--color-secondary)]/40'
                )}
              >
              <button
                onClick={() => setOpenZoneId(isOpen ? null : zone.id)}
                className="w-full flex items-center gap-3 px-4 py-3.5 text-left"
              >
                <span className="text-[11px] font-mono text-[var(--color-muted-foreground)] w-6 flex-shrink-0 tabular-nums">
                  {String(zone.order).padStart(2, '0')}
                </span>

                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-1.5">
                    <p className="text-[14px] font-semibold text-[var(--color-foreground)] truncate">
                      {zone.label}
                    </p>
                    {isCurrent && (
                      <span className="flex items-center gap-0.5 text-[10px] font-semibold px-1.5 py-0.5 rounded-full bg-[#007AFF]/15 text-[#007AFF] flex-shrink-0">
                        <MapPin className="w-2.5 h-2.5" /> ici
                      </span>
                    )}
                  </div>
                  <div className="h-1.5 bg-[var(--color-border)]/60 rounded-full overflow-hidden mt-2">
                    <div
                      className={cn('h-full rounded-full transition-all', progressColor(zone.avgMastery))}
                      style={{ width: `${zone.avgMastery}%` }}
                    />
                  </div>
                  <p className="text-[11px] text-[var(--color-muted-foreground)] mt-1 tabular-nums">
                    {zone.reviewedCount}/{zone.total} révisées · {zone.avgMastery}% maîtrise moy.
                    {zone.found < zone.total && ` · ${zone.total - zone.found} pas encore seedées`}
                  </p>
                </div>

                <ChevronDown
                  className={cn(
                    'w-4 h-4 text-[var(--color-muted-foreground)] flex-shrink-0 transition-transform',
                    isOpen && 'rotate-180'
                  )}
                />
              </button>

              {isOpen && (
                <div className="px-4 pb-3.5 space-y-1.5 border-t border-[var(--color-border)]/60 pt-2.5">
                  {zone.topics.map((topic) => {
                    const note = notesByTopic[topic]
                    const reviewed = note?.review_status === 'reviewed'
                    return (
                      <div key={topic} className="flex items-start gap-2 py-0.5">
                        {reviewed ? (
                          <CheckCircle2 className="w-3.5 h-3.5 text-emerald-500 flex-shrink-0 mt-0.5" />
                        ) : (
                          <Circle className="w-3.5 h-3.5 text-[var(--color-muted-foreground)] flex-shrink-0 mt-0.5" />
                        )}
                        <p
                          className={cn(
                            'text-[12.5px] leading-snug',
                            note ? 'text-[var(--color-foreground)]' : 'text-[var(--color-muted-foreground)] italic'
                          )}
                        >
                          {topic}
                          {!note && ' (pas encore en base)'}
                        </p>
                      </div>
                    )
                  })}
                </div>
              )}
              </div>
            </div>
          )
        })}
      </div>
    </div>
  )
}
