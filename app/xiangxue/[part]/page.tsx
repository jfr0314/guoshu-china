import { XIANGXUE } from "@/lib/guoshu/xiangxue"
import { notFound } from "next/navigation"

export default function PartPage({ params }: { params: { part: string } }) {
  const data = (XIANGXUE as any)[params.part]
  if (!data) return notFound()

  return (
    <main class="max-w-2xl mx-auto p-6 space-y-6">
      <h1 class="text-2xl font-bold">{data.name}</h1>

      <section class="space-y-2">
        <h2 class="font-semibold">通俗理解</h2>
        <p>{data.plain}</p>
      </section>

      <section class="space-y-2">
        <h2 class="font-semibold">生活联想</h2>
        <p>{data.life}</p>
      </section>

      <section class="space-y-2">
        <h2 class="font-semibold">行动建议</h2>
        <ul class="list-disc ml-6">
          {data.action.map((a: string, i: number) => <li key={i}>{a}</li>)}
        </ul>
      </section>

      <details class="border-t pt-4">
        <summary class="cursor-pointer text-blue-600">查看典籍原文</summary>
        <p class="mt-2 text-sm text-gray-600">{data.classic}</p>
      </details>
    </main>
  )
}