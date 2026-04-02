const BASE_URL = 'https://xeno-canto.org/api/2/recordings'

async function fetchRecordings(query, signal) {
  const params = new URLSearchParams({ query })
  const res = await fetch(`${BASE_URL}?${params}`, { signal })
  if (!res.ok) throw new Error(`xeno-canto request failed: ${res.status}`)
  const data = await res.json()
  return data.recordings || []
}

/**
 * Get the best available audio URL for a bird by common name.
 * Falls back through quality filters if no recordings are found.
 * Returns { url, recordist, license } or throws if nothing found.
 */
export async function getBirdAudio(commonName, signal) {
  const name = `"${commonName}"`

  // Attempt 1: Canada, song type, quality A
  let recordings = await fetchRecordings(
    `en:${name} cnt:Canada type:song q:A`,
    signal,
  )

  // Attempt 2: Canada, song type, any quality
  if (recordings.length === 0) {
    recordings = await fetchRecordings(
      `en:${name} cnt:Canada type:song`,
      signal,
    )
  }

  // Attempt 3: Any country, song type
  if (recordings.length === 0) {
    recordings = await fetchRecordings(`en:${name} type:song`, signal)
  }

  if (recordings.length === 0) {
    throw new Error(`No recordings found for "${commonName}"`)
  }

  const rec = recordings[0]
  // xeno-canto file URLs need https
  const url = rec.file.startsWith('//') ? `https:${rec.file}` : rec.file

  return {
    url,
    recordist: rec.rec,
    license: rec.lic,
  }
}
