import { TimeToHours } from "@/components/tools/conversion-tools";
import { ToolPage, toolMetadata } from "@/components/tools/tool-page";

export const metadata = toolMetadata("time-to-hours");

export default function Page() {
  return (
    <ToolPage slug="time-to-hours">
      <TimeToHours />
    </ToolPage>
  );
}
