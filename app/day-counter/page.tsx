import { DaysBetween } from "@/components/tools/date-tools";
import { ToolPage, toolMetadata } from "@/components/tools/tool-page";

export const metadata = toolMetadata("day-counter");

export default function Page() {
  return (
    <ToolPage slug="day-counter">
      <DaysBetween title="Day Counter" />
    </ToolPage>
  );
}
