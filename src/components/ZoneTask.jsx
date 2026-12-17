import { useState } from 'react'
import { PencilLine } from 'lucide-react'
import { ZONE_TASKS } from '../lib/zoneTasks'

const read = (k) => { try { return localStorage.getItem(k) || '' } catch { return '' } }

// Tâche de validation d'une zone : repliée par défaut pour ne pas alourdir la roadmap.
export default function ZoneTask({ zoneId }) {
  const data = ZONE_TASKS[zoneId]
  const key = `mile_zone_task_${zoneId}`
  const [draft, setDraft] = useState(() => read(key))
  if (!data) return null

  const save = (v) => {
    setDraft(v)
    try { localStorage.setItem(key, v) } catch { /* stockage indisponible : le brouillon reste en mémoire */ }
  }

  return (
    <details className="ml-3 mb-1.5 border-l-2 border-dashed border-[var(--color-border)] pl-4">
      <summary className="cursor-pointer py-1 text-[11px] font-semibold text-[#007AFF]">
        Voir l’ordre d’exécution, l’exemple et ta tâche
      </summary>
      <div className="space-y-3 py-2">
        <ol className="space-y-1">
          {data.steps.map((s, i) => (
            <li key={s} className="flex items-center gap-2 text-[12px] text-[var(--color-foreground)]">
              <span className="flex h-4 w-4 flex-shrink-0 items-center justify-center rounded-full bg-[#007AFF]/15 text-[10px] font-semibold text-[#007AFF]">
                {i + 1}
              </span>
              {s}
            </li>
          ))}
        </ol>
        <pre className="overflow-x-auto rounded-xl bg-[var(--color-secondary)] p-3 text-[11px] leading-relaxed">
          <code>{data.code}</code>
        </pre>
        <div>
          <p className="flex items-center gap-1 text-[12.5px] font-semibold text-[var(--color-foreground)]">
            <PencilLine className="h-3.5 w-3.5" /> À toi
          </p>
          <p className="text-[12.5px] text-[var(--color-foreground)]">{data.task}</p>
          <p className="text-[11px] text-[var(--color-muted-foreground)]">Réussi si : {data.check}</p>
          <textarea
            value={draft}
            onChange={(e) => save(e.target.value)}
            rows={6}
            spellCheck={false}
            aria-label="Ton code"
            placeholder="Écris ta version ici, sans regarder l’exemple…"
            className="mt-2 w-full rounded-xl border border-[var(--color-border)] bg-transparent p-3 font-mono text-[12px]"
          />
        </div>
      </div>
    </details>
  )
}
