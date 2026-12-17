export default function Logo({ className = '' }) {
  return (
    <a href="#" className={`inline-flex items-center gap-2.5 text-ink select-none ${className}`}>
      <span className="w-7 h-7 rounded-lg bg-ink text-white text-[9px] font-semibold tracking-tight flex items-center justify-center">
        TVP
      </span>
      <span className="text-[19px] font-semibold tracking-[-0.03em]">Tri-Valley Prep</span>
    </a>
  );
}
