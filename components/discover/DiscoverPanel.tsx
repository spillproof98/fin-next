import DiscoverTabs from './DiscoverTabs'

export default function DiscoverPanel() {
  return (
    <div className="relative bg-white rounded-2xl shadow-sm p-5 min-h-[420px] lg:sticky lg:top-6">
      <h3 className="text-base font-semibold text-gray-900 mb-4">
        Discover
      </h3>

      <DiscoverTabs />
    </div>
  )
}
