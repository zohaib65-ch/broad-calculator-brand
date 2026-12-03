import { TimeToMinutes } from "@/components/tools/conversion-tools";
import { ToolPage, toolMetadata } from "@/components/tools/tool-page";

export const metadata = toolMetadata("time-to-minutes");

export default function Page() {
  return (
    <ToolPage slug="time-to-minutes">
      <TimeToMinutes />
    </ToolPage>
  );
}
