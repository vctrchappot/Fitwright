// Axonometric drawing of three interface layers.
export function Blueprint() {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 -18 480 292"
      className="hidden h-64 w-[44%] text-primary md:block"
    >
      <defs>
        <pattern id="dots" width="14" height="14" patternUnits="userSpaceOnUse">
          <circle cx="7" cy="7" r="0.85" fill="currentColor" opacity=".42" />
        </pattern>
        <linearGradient id="fade">
          <stop stopOpacity="0" />
          <stop offset=".3" stopColor="white" />
          <stop offset=".8" stopColor="white" />
          <stop offset="1" stopOpacity="0" />
        </linearGradient>
        <mask id="edges">
          <rect width="480" height="256" fill="url(#fade)" />
        </mask>
      </defs>
      <g mask="url(#edges)">
        <rect width="480" height="256" fill="url(#dots)" />
        <g stroke="currentColor" strokeWidth=".7" opacity=".35" fill="none">
          <path d="M0 38 436 256M55 0l425 212M0 212 424 0M55 256 480 44" />
          <path
            strokeDasharray="4 4"
            d="M110 34v178M250 4v250M390 34v178M0 128h480"
          />
        </g>
      </g>
      {[0, 1, 2].map((i) => (
        <g
          key={i}
          transform={`translate(250 ${174 - i * 45})`}
          stroke="currentColor"
          strokeLinejoin="round"
        >
          <path d="M-140 0v9L0 79 140 9V0" className="fill-background" />
          <path
            d="M-140 0v9L0 79 140 9V0"
            fill="currentColor"
            fillOpacity={i === 2 ? 0.9 : 0.14}
          />
          <path d="M0 70v9" />
          <g transform="matrix(1 .5 -1 .5 0 -70)">
            <rect width="140" height="140" rx="6" className="fill-background" />
            <rect
              width="140"
              height="140"
              rx="6"
              fill="currentColor"
              fillOpacity={i === 2 ? 1 : 0.05}
            />
            {i === 2 ? (
              <g stroke="none" className="fill-primary-foreground">
                <rect x="12" y="12" width="116" height="15" rx="3" />
                <rect
                  x="12"
                  y="35"
                  width="36"
                  height="93"
                  rx="3"
                  opacity=".5"
                />
                <rect
                  x="56"
                  y="35"
                  width="72"
                  height="55"
                  rx="3"
                  opacity=".95"
                />
                <rect
                  x="56"
                  y="98"
                  width="32"
                  height="30"
                  rx="3"
                  opacity=".63"
                />
                <rect
                  x="96"
                  y="98"
                  width="32"
                  height="30"
                  rx="3"
                  opacity=".83"
                />
              </g>
            ) : (
              <g fill="none" opacity=".55">
                <rect x="10" y="10" width="120" height="120" rx="3" />
                <path d="M10 90h120M10 50h120M50 10v120M90 10v120" />
              </g>
            )}
          </g>
        </g>
      ))}
      <path
        d="M72 69h12m-6-6v12m308 119h12m-6-6v12m28-153h12m-6-6v12M48 178h12m-6-6v12"
        stroke="currentColor"
      />
    </svg>
  )
}
