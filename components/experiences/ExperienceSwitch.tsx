"use client"

import dynamic from "next/dynamic"
import { Suspense } from "react"

const Templates = dynamic(() => import("@/components/experiences/Templates"), {
  ssr: false
})

export default function ExperienceSwitch({ index }: { index: number }) {
  if (typeof window !== "undefined") {
    const ev = new CustomEvent("experience-change", { detail: { index } })
    window.dispatchEvent(ev)
  }
  return (
    <Suspense fallback={<div className="min-h-screen flex items-center justify-center">Loading…</div>}>
      <Templates index={index} />
    </Suspense>
  )
}
