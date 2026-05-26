import Link from "next/link"
import { YIJING } from "@/lib/guoshu/yijing"

export default function YijingIndex() {
  return (
    <main class="max-w-2xl mx-auto p-6 space-y-6">
      <h1 class="text-xl font-bold">易经 · 卦象解析</h1>
      <div class="grid grid-cols-2 gap-4">
        {Object.entries(YIJING).map(([key, g]) => (
          <Link key={key} href={`/yijing/${key}`} class="border p-4 rounded text-center">
            {g.name}
          </Link>
        ))}
      </div>
    </main>
  )
}