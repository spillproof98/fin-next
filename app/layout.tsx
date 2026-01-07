import './globals.css'

export const metadata = {
  title: 'fin-next',
  description: 'Dynamic Portfolio Dashboard',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body className="bg-[#F7F7FB] text-gray-900 antialiased">
        {children}
      </body>
    </html>
  )
}
