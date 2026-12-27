export type FlowerPulse = { type: 'hover' | 'flip' | 'settle'; direction?: 1 | -1 };

/** Lets any section nudge the persistent flower, stars and petals. */
export const pulseFlower = (detail: FlowerPulse) => {
  if (typeof window === 'undefined') return;
  window.dispatchEvent(new CustomEvent<FlowerPulse>('flower:pulse', { detail }));
};
