import { site } from '@/data/site';

const items = [
  ...site.cities,
  '420+ families taught',
  '4.9 / 5 average',
  'First class free',
];

export function Ticker() {
  return (
    <div className="ticker" aria-hidden="true">
      <div className="ticker__track" data-ticker>
        {[0, 1].map((copy) => (
          <div className="ticker__group" key={copy}>
            {items.map((item) => (
              <span className="ticker__item" key={`${copy}-${item}`}>
                {item}
                <span className="ticker__dot" />
              </span>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}
