export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="zh-CN">
      <body className="bg-gray-50 text-gray-800">
        <header className="p-4 text-center font-bold text-lg border-b bg-white">
          中华传统国术 · 趣味解析
        </header>
        {children}
      </body>
    </html>
  )
}