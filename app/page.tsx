export default function Home() {
  return (
    <main class="max-w-2xl mx-auto p-6 space-y-6">
      <h1 class="text-2xl font-bold">选择解析内容</h1>
      <div class="grid grid-cols-2 gap-4">
        <a href="/xiangxue" class="border p-4 rounded text-center hover:bg-gray-100">相学解析</a>
        <a href="/yijing" class="border p-4 rounded text-center hover:bg-gray-100">易经解析</a>
        <a href="/admin" class="border p-4 rounded text-center hover:bg-gray-100">后台统计</a>
      </div>
    </main>
  )
}