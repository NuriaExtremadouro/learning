import type { ReactNode } from 'react'
import { PageHeader } from './PageHeader'
import { Placeholder } from './Placeholder'

type MessagePageProps = {
  back: { to: string; label: string }
  icon: string
  title: ReactNode
  children?: ReactNode
}

/** A back link plus a friendly message (not found, nothing to study...). */
export function MessagePage({ back, icon, title, children }: MessagePageProps) {
  return (
    <>
      <PageHeader back={back} />
      <Placeholder icon={icon} title={title}>
        {children}
      </Placeholder>
    </>
  )
}
