"use client"

import Image, { ImageProps } from "next/image"
import { CSSProperties, useState } from "react"

const FALLBACK =
  "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='600' height='400'%3E%3Crect width='100%25' height='100%25' fill='%23e5e5e5'/%3E%3C/svg%3E"

export default function SmartImage(props: ImageProps & { grayscale?: boolean }) {
  const { grayscale, ...rest } = props
  const [src, setSrc] = useState(rest.src)
  const isExternal = typeof src === "string" && /^https?:\/\//.test(src)
  if (isExternal) {
    return (
      // eslint-disable-next-line @next/next/no-img-element
      <img
        src={String(src)}
        alt={typeof rest.alt === "string" ? rest.alt : ""}
        onError={() => setSrc(FALLBACK)}
        style={
          {
            maxWidth: "100%",
            height: "auto",
            objectFit: (rest.style as CSSProperties | undefined)?.objectFit || "contain",
            filter: grayscale ? "grayscale(100%)" : undefined,
            ...(rest.style as CSSProperties | undefined)
          } as CSSProperties
        }
      />
    )
  }
  return (
    <Image
      {...rest}
      src={src}
      onError={() => setSrc(FALLBACK)}
      unoptimized
      style={
        {
          filter: grayscale ? "grayscale(100%)" : undefined,
          ...rest.style
        } as CSSProperties
      }
    />
  )
}
