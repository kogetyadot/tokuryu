import React from 'react';

export interface FloatingCalloutItem {
  id: number;
  x: number; // viewport px
  y: number; // viewport px
  text: string;
  subText?: string;
  kind: 'cash' | 'combo' | 'bust' | 'alert';
}

interface FloatingCalloutsProps {
  callouts: FloatingCalloutItem[];
  screenFlash: { id: number; kind: 'gold' | 'crimson' } | null;
}

/**
 * Renders world-projected impact callouts (+¥180万!!, CHAIN ×3!, 摘発!!)
 * and brief full-screen impact flashes directly over the 3D city viewport.
 */
export const FloatingCallouts: React.FC<FloatingCalloutsProps> = ({
  callouts,
  screenFlash,
}) => {
  return (
    <>
      {screenFlash && (
        <div
          key={screenFlash.id}
          className={`game-screen-flash flash-${screenFlash.kind}`}
          aria-hidden="true"
        />
      )}

      <div className="floating-callouts-layer" aria-hidden="true">
        {callouts.map((c) => (
          <div
            key={c.id}
            className={`world-callout kind-${c.kind}`}
            style={{ left: `${c.x}px`, top: `${c.y}px` }}
          >
            <span className="world-callout-main">{c.text}</span>
            {c.subText && <span className="world-callout-sub">{c.subText}</span>}
          </div>
        ))}
      </div>
    </>
  );
};
