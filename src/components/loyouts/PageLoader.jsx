export default function PageLoader() {
  return (
    <div className="page-loader" role="status" aria-label="Loading Divine Laundry">
      <div className="page-loader-icon" aria-hidden="true">
        <svg className="page-loader-machine" viewBox="0 0 160 160" fill="none">
          <rect className="washer-shell" x="25" y="14" width="110" height="132" rx="20" />
          <path className="washer-panel" d="M27 48h106" />
          <circle className="washer-control" cx="43" cy="32" r="4" />
          <path className="washer-control" d="M59 32h18" />
          <circle className="washer-door" cx="80" cy="96" r="34" />
          <g className="washer-water">
            <path d="M59 95c6-11 13-16 22-14 8 2 11 8 19 7 5-1 8-4 11-8" />
            <path d="M57 104c8-5 14-5 21-1 8 5 15 5 24 0" />
          </g>
          <circle className="washer-bubble bubble-one" cx="111" cy="57" r="5" />
          <circle className="washer-bubble bubble-two" cx="125" cy="77" r="3.5" />
          <circle className="washer-bubble bubble-three" cx="39" cy="72" r="3" />
        </svg>
        <span className="page-loader-caption">Freshening things up</span>
      </div>
    </div>
  );
}
