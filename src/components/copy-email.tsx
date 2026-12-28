'use client'

import { useEffect, useState } from 'react'
import { Icon } from './icon'

export function CopyEmail({ email, label, done }: { email: string; label: string; done: string }) {
  const [copied, setCopied] = useState(false)

  useEffect(() => {
    if (!copied) return
    const timer = setTimeout(() => setCopied(false), 2400)
    return () => clearTimeout(timer)
  }, [copied])

  async function copy() {
    try {
      await navigator.clipboard.writeText(email)
      setCopied(true)
    } catch {
      // Clipboard blocked: the address stays on screen, selectable.
    }
  }

  return (
    <>
      <button type="button" className="btn secondary" onClick={copy}>
        <Icon name={copied ? 'check' : 'copy'} size={20} />
        {copied ? done : label}
      </button>
      <span className="visually-hidden" role="status">
        {copied ? done : ''}
      </span>
    </>
  )
}
