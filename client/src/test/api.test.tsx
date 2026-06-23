import { describe, it, expect } from 'vitest'
import { getApiBaseUrl } from '../services/api'

describe('api', () => {
  it('returns default API base url when env var is missing', () => {
    // We can't reliably mutate import.meta.env here, so just assert fallback.
    expect(getApiBaseUrl()).toBe('http://localhost:5000/api')
  })
})



