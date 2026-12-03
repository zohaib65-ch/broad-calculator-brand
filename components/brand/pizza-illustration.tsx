import { cn } from "@/lib/utils";

const SLICES = 8;
const C = 200;
const R = 160;
/** Toppings sit between the cut lines: one per slice, alternating distance from the centre. */
const toppings = Array.from({ length: 8 }, (_, index) => {
  const angle = ((index + 0.5) * 2 * Math.PI) / 8 - Math.PI / 2;
  const distance = index % 2 === 0 ? 105 : 62;
  return [Math.round(C + distance * Math.cos(angle)), Math.round(C + distance * Math.sin(angle))] as const;
});

/** Flat, decorative top-view pizza. Pure SVG with a fixed aspect ratio (no layout shift). */
export function PizzaIllustration({ className }: { className?: string }) {
  const cuts = Array.from({ length: SLICES }, (_, index) => {
    const angle = (index * 2 * Math.PI) / SLICES - Math.PI / 2;
    return { x: C + R * Math.cos(angle), y: C + R * Math.sin(angle) };
  });
  return (
    <svg viewBox="0 0 400 400" aria-hidden="true" className={cn("aspect-square w-full", className)}>
      <circle cx={C} cy={C} r={R + 16} fill="#E9B872" />
      <circle cx={C} cy={C} r={R} fill="#F6D58E" />
      {toppings.map(([x, y]) => (
        <circle key={`${x}-${y}`} cx={x} cy={y} r={15} fill="#C2410C" />
      ))}
      {cuts.map(({ x, y }) => (
        <line key={`${x}-${y}`} x1={C} y1={C} x2={x} y2={y} stroke="#E9B872" strokeWidth={3} />
      ))}
    </svg>
  );
}
