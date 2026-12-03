import { DayOfWeek } from "@/components/tools/date-tools";
import { ToolPage, toolMetadata } from "@/components/tools/tool-page";

export const metadata = toolMetadata("day-of-the-week");

export default function Page() {
  return (
    <ToolPage slug="day-of-the-week">
      <DayOfWeek />
    </ToolPage>
  );
}
