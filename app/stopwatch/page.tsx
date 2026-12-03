import { Stopwatch } from "@/components/tools/timer-tools";
import { ToolPage, toolMetadata } from "@/components/tools/tool-page";

export const metadata = toolMetadata("stopwatch");

export default function Page() {
  return (
    <ToolPage slug="stopwatch">
      <Stopwatch />
    </ToolPage>
  );
}
