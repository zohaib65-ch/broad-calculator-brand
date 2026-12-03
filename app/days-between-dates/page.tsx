import { DaysBetween } from "@/components/tools/date-tools";
import { ToolPage, toolMetadata } from "@/components/tools/tool-page";

export const metadata = toolMetadata("days-between-dates");

export default function Page() {
  return (
    <ToolPage slug="days-between-dates">
      <DaysBetween title="Days Between Dates" />
    </ToolPage>
  );
}
