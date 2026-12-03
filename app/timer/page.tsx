import { CountdownTimer } from "@/components/tools/timer-tools";
import { ToolPage, toolMetadata } from "@/components/tools/tool-page";

export const metadata = toolMetadata("timer");

export default function Page() {
  return (
    <ToolPage slug="timer">
      <CountdownTimer title="Timer" />
    </ToolPage>
  );
}
