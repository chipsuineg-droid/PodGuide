export function PodGuideLogo({ className = "text-[21px]" }: { className?: string }) {
  return (
    <span
      className={`font-display font-light tracking-[-0.03em] leading-none select-none inline-flex items-baseline ${className}`}
    >
      <span className="text-white">pod</span>
      <span className="text-red-600">guide</span>
    </span>
  )
}
