// Live sculpture and CAD overlay used only on the home tour.
export function Plate() {
  return (
    <div className="plate" aria-hidden="true">
      <div className="draft-grid" />
      <img alt="" width="1040" height="1040" />
      <canvas />
      <svg
        className="datum"
        viewBox="0 0 640 640"
        focusable="false"
        fill="none"
        stroke="currentColor"
      >
        <g opacity=".62" strokeWidth=".85">
          <path strokeDasharray="25 5 3 5" d="M320 12V628M12 320H628" />
          <circle strokeDasharray="5 9" cx="320" cy="320" r="248" />
          <path d="M34 472v106h76M530 578h76V442M34 168V54h76M530 54h76v106" />
          <path d="M34 592v18m0 -9h572m0 -9v18M22 54H7m7 0v524m-7 0h15" />
          <path
            d="m28 607 12 -12m560 12 12 -12M8 60l12 -12M8 584l12 -12"
            strokeWidth="2"
          />
        </g>
        <path
          d="M52 320h30l-13 -5v10l13 -5M588 320h-30l13 -5v10l-13 -5"
          fill="currentColor"
        />
        <g
          stroke="none"
          fill="currentColor"
          fontSize="13"
          fontFamily="monospace"
        >
          <text x="52" y="306">
            A
          </text>
          <text x="580" y="306">
            A
          </text>
          <text x="39" y="44">
            X
          </text>
          <text x="615" y="578">
            Z
          </text>
        </g>
      </svg>
    </div>
  );
}
