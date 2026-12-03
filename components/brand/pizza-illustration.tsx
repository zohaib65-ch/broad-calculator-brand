import { cn } from "@/lib/utils";

const SLICES = 8;
const C = 200;
const R = 150;
/** Uneven topping sizes, one or two per slice, placed between the cut lines. */
const toppingRadii = [16, 11, 14, 9, 15, 12, 10, 13];

const toppings = toppingRadii.map((r, index) => {
  const angle = ((index + 0.5) * 2 * Math.PI) / SLICES - Math.PI / 2 + (index % 3 === 0 ? 0.08 : -0.05);
  const distance = index % 2 === 0 ? 98 : 58;
  return { x: Math.round(C + distance * Math.cos(angle)), y: Math.round(C + distance * Math.sin(angle)), r };
});

/** Flat, decorative top-view pizza. Pure SVG with a fixed aspect ratio (no layout shift). */
export function PizzaIllustration({ className }: { className?: string }) {
  const cuts = Array.from({ length: SLICES }, (_, index) => {
    const angle = (index * 2 * Math.PI) / SLICES - Math.PI / 2;
    return { x: C + R * Math.cos(angle), y: C + R * Math.sin(angle) };
  });
  return (
    <svg viewBox="0 0 400 400" aria-hidden="true" className={cn("aspect-square w-full", className)}>
      {/* crust with a subtle baked edge */}
      <circle cx={C} cy={C} r={R + 24} fill="#E9B872" />
      <circle cx={C} cy={C} r={R + 24} fill="none" stroke="#D99E52" strokeWidth={3} />
      <circle cx={C} cy={C} r={R + 4} fill="#DDA45C" />
      <circle cx={C} cy={C} r={R} fill="#F6D58E" />
      {toppings.map(({ x, y, r }) => (
        <circle key={`${x}-${y}`} cx={x} cy={y} r={r} fill="#C2410C" />
      ))}
      {cuts.map(({ x, y }) => (
        <line key={`${x}-${y}`} x1={C} y1={C} x2={x} y2={y} stroke="#E2AE68" strokeWidth={3} />
      ))}
    </svg>
  );
}
