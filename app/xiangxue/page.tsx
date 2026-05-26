import Link from "next/link"

export default function XiangxueIndex() {
  return (
    <main class="max-w-2xl mx-auto p-6 space-y-6">
      <h1 class="text-xl font-bold">相学 · 部位解析</h1>
      <div class="grid grid-cols-2 gap-4">
        <Link href="/xiangxue/e" class="border p-4 rounded text-center">额</Link>
        <Link href="/xiangxue/mei" class="border p-4 rounded text-center">眉</Link>
        <Link href="/xiangxue/yan" class="border p-4 rounded text-center">眼</Link>
        <Link href="/xiangxue/bi" class="border p-4 rounded text-center">鼻</Link>
        <Link href="/xiangxue/kou" class="border p-4 rounded text-center">口</Link>
      </div>
    </main>
  )
}