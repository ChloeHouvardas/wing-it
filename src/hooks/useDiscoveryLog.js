import { useState } from 'react'
import { birds } from '../data/birds'

const STORAGE_KEY = 'wingit-discovery-log'

function loadLog() {
  try {
    return JSON.parse(localStorage.getItem(STORAGE_KEY) || '[]')
  } catch {
    return []
  }
}

export function useDiscoveryLog() {
  const [logIds, setLogIds] = useState(loadLog)

  function addBird(birdId) {
    setLogIds((prev) => {
      if (prev.includes(birdId)) return prev
      const next = [...prev, birdId]
      localStorage.setItem(STORAGE_KEY, JSON.stringify(next))
      return next
    })
  }

  function clearLog() {
    localStorage.removeItem(STORAGE_KEY)
    setLogIds([])
  }

  const discoveredBirds = logIds
    .map((id) => birds.find((b) => b.id === id))
    .filter(Boolean)

  return { discoveredBirds, addBird, clearLog, count: logIds.length }
}
