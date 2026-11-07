/**
 * PageBanner — the shared banner visual: a purpose-designed, page-specific SVG
 * composition on the right of the banner, masked into the dark canvas.
 * Hidden below lg so mobile stays text-led. One system, twelve artworks.
 */
export default function PageBanner({ name }: { name: string }) {
  return (
    <div
      aria-hidden
      className="pointer-events-none absolute inset-y-0 right-0 hidden w-[44%] lg:block"
      style={{
        WebkitMaskImage: 'linear-gradient(to left, black 50%, transparent 94%)',
        maskImage: 'linear-gradient(to left, black 50%, transparent 94%)',
      }}
    >
      <div className="flex h-full items-center justify-end pr-8 opacity-95 xl:pr-4">
        <img
          src={`/banners/${name}.svg`}
          alt=""
          width="560"
          height="400"
          loading="eager"
          className="w-full max-w-[560px] xl:max-w-[640px]"
        />
      </div>
    </div>
  )
}
