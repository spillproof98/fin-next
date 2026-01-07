export default function Button({
  children,
  onClick,
  variant = 'primary',
  className = '',
}: {
  children: React.ReactNode
  onClick?: () => void
  variant?: 'primary' | 'ghost'
  className?: string
}) {
  const base = 'px-4 py-2 rounded-lg text-sm transition'

  const styles =
    variant === 'primary'
      ? 'bg-primary text-white hover:opacity-90'
      : 'bg-transparent hover:bg-gray-100'

  return (
    <button
      onClick={onClick}
      className={`${base} ${styles} ${className}`}
    >
      {children}
    </button>
  )
}
