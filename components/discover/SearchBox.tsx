export default function SearchBox({
  value,
  onChange,
}: {
  value: string;
  onChange: (v: string) => void;
}) {
  return (
    <input
      value={value}
      onChange={(e) => onChange(e.target.value)}
      placeholder="Search stocks"
      className="w-full border rounded-lg px-3 py-2 text-sm focus:ring-2 focus:ring-primary"
    />
  );
}
