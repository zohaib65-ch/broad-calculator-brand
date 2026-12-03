import { BusinessDay } from "@/components/tools/date-tools";
import { ToolPage, toolMetadata } from "@/components/tools/tool-page";

export const metadata = toolMetadata("business-day-calculator");

export default function Page() {
  return (
    <ToolPage slug="business-day-calculator">
      <BusinessDay />
    </ToolPage>
  );
}
