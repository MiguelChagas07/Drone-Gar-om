export function Telemetry({ label, value, progress }: { label: string; value: string; progress?: number }) {
  return (
    <div>
      <div className="flex items-center justify-between gap-3 text-sm">
        <dt className="text-[#725f58]">{label}</dt>
        <dd className="font-bold text-[#351c18]">{value}</dd>
      </div>
      {progress !== undefined && (
        <div className="mt-2 h-1.5 overflow-hidden rounded-full bg-[#eaded8]">
          <div className="h-full rounded-full bg-gradient-to-r from-[#a7232d] to-[#ff9f2e]" style={{ width: `${Math.max(0, Math.min(progress, 100))}%` }} />
        </div>
      )}
    </div>
  )
}
