import React, { useEffect, useState } from 'react'
import { getApiBaseUrl } from '../services/api'

type HealthResponse = { ok: boolean; service: string }

export default function Health() {
  const [data, setData] = useState<HealthResponse | null>(null)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    const base = getApiBaseUrl()
    fetch(`${base}/health`)
      .then(async (r) => {
        if (!r.ok) throw new Error(await r.text())
        return (await r.json()) as HealthResponse
      })
      .then(setData)
      .catch((e) => setError(e?.message ?? 'Request failed'))
  }, [])

  return (
    <div style={{ padding: 16 }}>
      <h2>Server Health</h2>
      {error && <pre style={{ color: 'crimson' }}>{error}</pre>}
      {!error && !data && <p>Loading...</p>}
      {data && (
        <pre>{JSON.stringify(data, null, 2)}</pre>
      )}
    </div>
  )
}

