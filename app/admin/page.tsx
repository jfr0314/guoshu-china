import { prisma } from "@/lib/prisma"

export default async function Admin() {
  const pv = await prisma.visit.count()
  const uv = await prisma.visit.groupBy({ by: ["ip"] })
  const paths = await prisma.visit.groupBy({
    by: ["path"],
    _count: true,
    orderBy: { _count: { path: "desc" } }
  })

  return (
    <main class="max-w-2xl mx-auto p-6 space-y-6">
      <h1 class="text-2xl font-bold">后台统计</h1>

      <div class="grid grid-cols-2 gap-4">
        <div class="border p-4 rounded">
          <p class="text-sm text-gray-500">总访问量</p>
          <p class="text-2xl font-bold">{pv}</p>
        </div>
        <div class="border p-4 rounded">
          <p class="text-sm text-gray-500">独立访客</p>
          <p class="text-2xl font-bold">{uv.length}</p>
        </div>
      </div>

      <div>
        <p class="font-medium">模块热度</p>
        <ul class="space-y-1">
          {paths.map(p => (
            <li key={p.path} class="flex justify-between border-b py-1">
              <span>{p.path}</span>
              <span>{p._count}</span>
            </li>
          ))}
        </ul>
      </div>
    </main>
  )
}