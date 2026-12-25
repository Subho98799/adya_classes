'use client';

import { useEffect, useState } from 'react';
import type { parentPoints } from '@/data/site';

type Props = {
  groups: typeof parentPoints;
};

export function ParentGroups({ groups }: Props) {
  const [mobile, setMobile] = useState(false);
  const [open, setOpen] = useState<number | null>(0);

  useEffect(() => {
    const query = window.matchMedia('(max-width: 700px)');
    const update = () => setMobile(query.matches);

    update();
    query.addEventListener('change', update);
    return () => query.removeEventListener('change', update);
  }, []);

  return (
    <div className="parents__list" data-reveal-group>
      {groups.map((group, index) => {
        const isOpen = !mobile || open === index;
        return (
          <div
            className="parent-group"
            key={group.n}
            data-reveal-item
            data-open={isOpen}
            data-mobile={mobile}
          >
            {mobile ? (
              <h3 className="parent-group__heading">
                <button
                  type="button"
                  className="parent-group__btn"
                  id={`parent-btn-${index}`}
                  aria-expanded={isOpen}
                  aria-controls={`parent-panel-${index}`}
                  onClick={() => setOpen(isOpen ? null : index)}
                >
                  <span className="parent-group__n">{group.n}</span>
                  <span className="parent-group__title">{group.title}</span>
                  <span className="parent-group__icon" aria-hidden="true" />
                </button>
              </h3>
            ) : (
              <>
                <p className="parent-group__n">{group.n}</p>
                <h3 className="parent-group__title">{group.title}</h3>
              </>
            )}
            <div
              className="parent-group__panel"
              id={mobile ? `parent-panel-${index}` : undefined}
              role={mobile ? 'region' : undefined}
              aria-labelledby={mobile ? `parent-btn-${index}` : undefined}
              data-open={isOpen}
              inert={mobile && !isOpen}
            >
              <div>
                <ul className="parent-group__items">
                  {group.items.map((item) => (
                    <li key={item.title}>
                      <h4>{item.title}</h4>
                      <p>{item.body}</p>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}
