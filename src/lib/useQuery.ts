import { useCallback, useEffect, useState } from 'react'

/** Carrega dados, expõe reload() e atualiza sozinho a cada `interval` ms (se informado). */
export function useQuery<T>(fn: () => Promise<T>, deps: unknown[] = [], interval?: number) {
  const [data, setData] = useState<T | null>(null)
  const [error, setError] = useState<string | null>(null)
  const [loading, setLoading] = useState(true)

  // eslint-disable-next-line react-hooks/exhaustive-deps
  const load = useCallback(async () => {
    try {
      setData(await fn())
      setError(null)
    } catch (e) {
      setError(e instanceof Error ? e.message : 'Erro ao carregar dados.')
    } finally {
      setLoading(false)
    }
  }, deps)

  useEffect(() => {
    load()
    if (!interval) return
    const t = setInterval(load, interval)
    return () => clearInterval(t)
  }, [load, interval])

  return { data, error, loading, reload: load }
}
