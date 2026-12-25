const bands = [
  {
    key: 'back',
    items: [
      { label: 'Classes 1st–12th' },
      { label: 'All subjects' },
      { label: 'Home tuition & online', optional: true },
      { label: 'Sindri · Dhanbad' },
    ],
  },
  {
    key: 'front',
    items: [
      { label: 'Free demo class' },
      { label: 'Teacher replacement', optional: true },
      { label: 'Your child, our priority' },
    ],
  },
];

// The track holds identical copies side by side and slides by exactly one
// copy width, so the loop has no seam. Five copies keep it wider than the
// viewport on every screen size.
const COPIES = 5;

export function Ticker() {
  return (
    <div className="marquee" aria-hidden="true">
      {bands.map((band) => (
        <div className={`marquee__band marquee__band--${band.key}`} key={band.key}>
          <div className="marquee__track">
            {Array.from({ length: COPIES }, (_, copy) => (
              <div className="marquee__group" key={copy}>
                {band.items.map((item) => (
                  <span
                    className={`marquee__item${item.optional ? ' marquee__item--optional' : ''}`}
                    key={item.label}
                  >
                    {item.label}
                    <span className="marquee__dot" />
                  </span>
                ))}
              </div>
            ))}
          </div>
        </div>
      ))}
    </div>
  );
}
