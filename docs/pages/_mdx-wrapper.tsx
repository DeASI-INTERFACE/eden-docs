import { Analytics } from '@vercel/analytics/react'

export default function MDXWrapper({ children }: { children: React.ReactNode }) {
  return (
    <>
      {children}
      <Analytics />
    </>
  )
}
