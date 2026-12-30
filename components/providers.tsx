'use client'

import { MotionConfig } from 'framer-motion'
import type { ReactNode } from 'react'
import { RegisterProvider } from '@/components/register'
import { SmoothScroll } from '@/components/smooth-scroll'

export function Providers({ children }: { children: ReactNode }) {
  return (
    <MotionConfig reducedMotion="user">
      <RegisterProvider>
        <SmoothScroll />
        {children}
      </RegisterProvider>
    </MotionConfig>
  )
}
