export default function Tabs({
  tabs,
  active,
  onChange,
}: {
  tabs: string[]
  active: string
  onChange: (v: string) => void
}) {
  return (
    <div className="flex bg-lavender p-1 rounded-lg">
      {tabs.map((t) => (
        <button
          key={t}
          onClick={() => onChange(t)}
          className={`flex-1 py-1 rounded ${
            active === t ? 'bg-white' : ''
          }`}
        >
          {t}
        </button>
      ))}
    </div>
  )
}
