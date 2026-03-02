"use client"

import { useMemo, useState } from "react"
import ExperienceSwitch from "@/components/experiences/ExperienceSwitch"

export default function Home() {
  const [idx] = useState<number | null>(() => {
    try {
      const key = "cycle5Index"
      const prev = Number(localStorage.getItem(key) || "0")
      const next = (prev % 5) + 1
      localStorage.setItem(key, String(next))
      return next
    } catch {
      return 1
    }
  })

  const content = useMemo(() => {
    if (idx == null) return null
    return <ExperienceSwitch index={idx} />
  }, [idx])

  return content ?? null
}
