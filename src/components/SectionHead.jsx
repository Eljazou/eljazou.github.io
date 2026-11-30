/** Section label row: "/02 _ABOUT ————— SYS_02" in the HUD style. */
export default function SectionHead({ index, title, meta }) {
  return (
    <div className="reveal-head mb-10 flex items-center gap-4 label md:mb-16">
      <span className="text-lime">/{String(index).padStart(2, '0')}</span>
      <h2 className="text-ink">_{title}</h2>
      <span className="h-px flex-1 origin-left bg-line" data-line />
      <span className="text-mute">{meta}</span>
    </div>
  )
}
