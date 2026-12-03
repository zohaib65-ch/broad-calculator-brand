import { DaysSinceDate } from "@/components/tools/date-tools";
import { ToolPage, toolMetadata } from "@/components/tools/tool-page";

export const metadata = toolMetadata("days-since-date");

export default function Page() {
  return (
    <ToolPage slug="days-since-date">
      <DaysSinceDate />
    </ToolPage>
  );
}
