import { DateCalculator } from "@/components/tools/date-tools";
import { ToolPage, toolMetadata } from "@/components/tools/tool-page";

export const metadata = toolMetadata("date-calculator");

export default function Page() {
  return (
    <ToolPage slug="date-calculator">
      <DateCalculator />
    </ToolPage>
  );
}
