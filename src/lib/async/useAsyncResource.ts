import { useCallback, useEffect, useState } from 'react'

type AsyncStatus = 'idle' | 'loading' | 'success' | 'error'

type AsyncResource<T> = {
  status: AsyncStatus
  data: T | null
  error: string | null
  retry: () => void
}

/**
 * Standardized async state lifecycle so every page has loading/empty/error/retry support.
 */
export function useAsyncResource<T>(loader: () => Promise<T>): AsyncResource<T> {
  const [status, setStatus] = useState<AsyncStatus>('idle')
  const [data, setData] = useState<T | null>(null)
  const [error, setError] = useState<string | null>(null)
  const [retryToken, setRetryToken] = useState(0)

  const retry = useCallback(() => {
    setRetryToken((value) => value + 1)
  }, [])

  useEffect(() => {
    let disposed = false

    async function run() {
      setStatus('loading')
      setError(null)
      try {
        const result = await loader()
        if (disposed) return
        setData(result)
        setStatus('success')
      } catch (err) {
        if (disposed) return
        const message = err instanceof Error ? err.message : 'Unexpected async error'
        setError(message)
        setStatus('error')
      }
    }

    run()

    return () => {
      disposed = true
    }
  }, [loader, retryToken])

  return { status, data, error, retry }
}
