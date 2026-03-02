import { NextResponse } from "next/server"

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url)
  const src = searchParams.get("src")
  if (!src) {
    return new NextResponse("Missing src", { status: 400 })
  }
  try {
    const resp = await fetch(src, { headers: { "User-Agent": "Mozilla/5.0", Accept: "*/*" } })
    if (!resp.ok) {
      return new NextResponse("Upstream fetch failed", { status: 502 })
    }
    const contentType = resp.headers.get("content-type") || "image/png"
    const buf = Buffer.from(await resp.arrayBuffer())
    return new NextResponse(buf, {
      status: 200,
      headers: {
        "content-type": contentType,
        "cache-control": "public, max-age=3600"
      }
    })
  } catch (e) {
    return new NextResponse("Proxy error", { status: 500 })
  }
}

