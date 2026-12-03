import { DaysFromToday } from "@/components/tools/date-tools";
import { ToolPage, toolMetadata } from "@/components/tools/tool-page";

export const metadata = toolMetadata("days-from-today");

export default function Page() {
  return (
    <ToolPage slug="days-from-today">
      <DaysFromToday />
    </ToolPage>
  );
}
