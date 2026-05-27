import { useState, useEffect } from 'react'
import { hostelService } from '@/services/hostelService'

export function useHostels(initialParams = {}) {
  const [hostels, setHostels] = useState([])
  const [total, setTotal] = useState(0)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  const fetch = async (params = {}) => {
    setLoading(true)
    setError(null)
    try {
      const { data } = await hostelService.list(params)
      setHostels(data.results || data)
      setTotal(data.count || data.length || 0)
    } catch (err) {
      setError(err)
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    fetch(initialParams)
  }, [])

  return { hostels, total, loading, error, refetch: fetch }
}
