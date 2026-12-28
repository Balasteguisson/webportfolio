import { readFile } from 'node:fs/promises'
import { join } from 'node:path'
import { ImageResponse } from 'next/og'
import { site } from './site'
import type { Content } from './types'

/** The card shown when someone shares the link. */
export async function shareImage(content: Content, size: { width: number; height: number }) {
  const portrait = await readFile(join(process.cwd(), 'public/portrait.png'), 'base64')
  return new ImageResponse(
    <div
      style={{
        display: 'flex',
        width: '100%',
        height: '100%',
        background: '#000000',
        color: '#F5F5F7'
      }}
    >
      <div
        style={{
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'center',
          width: 700,
          paddingLeft: 72
        }}
      >
        <div style={{ fontSize: 27, color: '#E2B85C' }}>{content.hero.role}</div>
        <div style={{ marginTop: 20, fontSize: 64, lineHeight: 1.1, letterSpacing: -2 }}>
          {content.hero.title}
        </div>
        <div style={{ marginTop: 36, fontSize: 30, color: '#A1A1AA' }}>{site.name}</div>
      </div>
      <div
        style={{ display: 'flex', alignItems: 'flex-end', justifyContent: 'center', width: 500 }}
      >
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={`data:image/png;base64,${portrait}`} alt="" width={480} height={499} />
      </div>
    </div>,
    size
  )
}
