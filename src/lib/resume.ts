function looksLikePdf(response: Response): boolean {
  if (!response.ok) return false
  const type = (response.headers.get('content-type') ?? '').toLowerCase()
  return type.includes('pdf') || type.includes('octet-stream')
}

export async function canDownloadResume(path: string): Promise<boolean> {
  try {
    let response = await fetch(path, { method: 'HEAD' })
    if (response.status === 405 || response.status === 501) {
      response = await fetch(path, { headers: { Range: 'bytes=0-7' } })
    }
    return looksLikePdf(response)
  } catch {
    return false
  }
}

export function saveResume(path: string): void {
  const anchor = document.createElement('a')
  anchor.href = path
  anchor.download = path.split('/').pop() ?? 'resume.pdf'
  document.body.append(anchor)
  anchor.click()
  anchor.remove()
}
