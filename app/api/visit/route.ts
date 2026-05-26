import { prisma } from "@/lib/prisma"

export async function POST(req: Request) {
  const { path } = await req.json()
  await prisma.visit.create({
    data: {
      path,
      ip: req.headers.get("x-forwarded-for") || "unknown",
      ua: req.headers.get("user-agent") || "unknown"
    }
  })
  return new Response("ok")
}