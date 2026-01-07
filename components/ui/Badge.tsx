export default function Badge({
  children,
  color = 'gray',
}: {
  children: React.ReactNode
  color?: 'green' | 'red' | 'gray'
}) {
  const styles =
    color === 'green'
      ? 'bg-green-100 text-green-700'
      : color === 'red'
      ? 'bg-red-100 text-red-600'
      : 'bg-gray-100 text-gray-700'

  return (
    <span
      className={`text-xs px-2 py-1 rounded ${styles}`}
    >
      {children}
    </span>
  )
}
