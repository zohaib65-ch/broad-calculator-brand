import { HoursAndMinutes } from "@/components/tools/duration-tools";
import { ToolPage, toolMetadata } from "@/components/tools/tool-page";

export const metadata = toolMetadata("hours-and-minutes");

export default function Page() {
  return (
    <ToolPage slug="hours-and-minutes">
      <HoursAndMinutes />
    </ToolPage>
  );
}
