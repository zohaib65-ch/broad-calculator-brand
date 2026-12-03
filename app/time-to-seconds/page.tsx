import { TimeToSeconds } from "@/components/tools/conversion-tools";
import { ToolPage, toolMetadata } from "@/components/tools/tool-page";

export const metadata = toolMetadata("time-to-seconds");

export default function Page() {
  return (
    <ToolPage slug="time-to-seconds">
      <TimeToSeconds />
    </ToolPage>
  );
}
