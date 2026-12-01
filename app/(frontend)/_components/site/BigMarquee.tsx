"use client";

export default function BigMarquee() {
  const lines = [
    "Sustainable Change",
    "Community First",
    "Rooted in the Hill Tracts",
    "Together We Grow",
    "Lasting Impact",
  ];

  return (
    <>
      <section
        aria-hidden
        className="relative overflow-hidden bg-white py-14 sm:py-16 lg:py-20"
      >
        <div className="marquee-big flex w-max gap-8 pr-8 sm:gap-12 sm:pr-12">
          {[...lines, ...lines].map((line, i) => (
            <span
              key={i}
              className="flex shrink-0 items-center gap-8 sm:gap-12"
            >
              <span className="whitespace-nowrap font-heading text-[clamp(2.5rem,7vw,6rem)] font-bold uppercase leading-none tracking-[-0.04em] text-night">
                {line}
              </span>
              <span
                aria-hidden
                className="inline-block h-4 w-4 shrink-0 rotate-45 rounded-[50%_50%_50%_2px] bg-primary sm:h-5 sm:w-5"
              />
            </span>
          ))}
        </div>
      </section>

      <style jsx>{`
        .marquee-big {
          animation: scrollBig 60s linear infinite;
        }

        @keyframes scrollBig {
          from {
            transform: translateX(0);
          }
          to {
            transform: translateX(-50%);
          }
        }
      `}</style>
    </>
  );
}
