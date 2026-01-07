import AppHeader from '@/components/layout/AppHeader'

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <div className="min-h-screen bg-[#F3F4FA] py-6">
      <div className="max-w-[1280px] mx-auto bg-white rounded-2xl shadow-sm overflow-hidden">
        <AppHeader />

        <main className="px-8 py-6">{children}</main>
      </div>
    </div>
  )
}
