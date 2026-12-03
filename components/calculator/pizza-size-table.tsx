import { PIZZA_SIZES } from "@/lib/calculators/pizza/config";

/** Reference table of typical pizza sizes and slice counts. */
export function PizzaSizeTable() {
  return (
    <div className="max-w-[42rem] overflow-x-auto">
      <table className="w-full text-left text-sm">
        <caption className="caption-bottom pt-3 text-left text-sm text-muted-foreground">
          Typical values only. Sizes and slice counts vary by pizzeria.
        </caption>
        <thead>
          <tr className="border-b">
            <th scope="col" className="py-2.5 pr-4 font-semibold text-foreground">
              Size
            </th>
            <th scope="col" className="py-2.5 pr-4 font-semibold text-foreground">
              Typical diameter
            </th>
            <th scope="col" className="py-2.5 text-right font-semibold text-foreground">
              Typical slices
            </th>
          </tr>
        </thead>
        <tbody>
          {PIZZA_SIZES.map((size) => (
            <tr key={size.value} className="border-b">
              <th scope="row" className="py-2.5 pr-4 font-medium text-foreground">
                {size.label}
              </th>
              <td className="py-2.5 pr-4 text-body tabular-nums">
                {size.diameterIn} in ({size.diameterCm} cm)
              </td>
              <td className="py-2.5 text-right text-body tabular-nums">{size.defaultSlices}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
