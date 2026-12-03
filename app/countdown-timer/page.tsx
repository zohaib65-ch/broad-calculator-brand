import { CountdownTimer } from "@/components/tools/timer-tools";
import { ToolPage, toolMetadata } from "@/components/tools/tool-page";

export const metadata = toolMetadata("countdown-timer");

export default function Page() {
  return (
    <ToolPage slug="countdown-timer">
      <CountdownTimer title="Countdown Timer" />
    </ToolPage>
  );
}
