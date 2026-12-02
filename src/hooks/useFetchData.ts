import { useState, useEffect } from 'react'

interface FetchDataProps<T> {
  data: T | null
  loading: boolean
  error: Error | null
}

export function useFetchData<T>(url: string): FetchDataProps<T> {
  const [state, setState] = useState<FetchDataProps<T>>({
    data: null,
    error: null,
    loading: Boolean(url),
  })

  useEffect(() => {
    if (!url) return

    const abortController = new AbortController()

    async function fetchData() {
      try {
        const response = await fetch(url, {
          signal: abortController.signal,
        })

        if (!response.ok) {
          throw new Error(
            `HTTP ${response.status}: ${response.statusText}`
          )
        }

        const results: T = await response.json()

        if (!abortController.signal.aborted) {
          setState({
            data: results,
            error: null,
            loading: false,
          })
        }
      } catch (error: unknown) {
        if (abortController.signal.aborted) return

        setState({
          data: null,
          error: error instanceof Error
            ? error
            : new Error(String(error)),
          loading: false,
        })
      }
    }

    fetchData()

    return () => abortController.abort()
  }, [url])

  if (!url) {
    return { data: null, error: null, loading: false }
  }

  return state
}