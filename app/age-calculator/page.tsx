import { AgeCalculator } from "@/components/tools/date-tools";
import { ToolPage, toolMetadata } from "@/components/tools/tool-page";

export const metadata = toolMetadata("age-calculator");

export default function Page() {
  return (
    <ToolPage slug="age-calculator">
      <AgeCalculator />
    </ToolPage>
  );
}
