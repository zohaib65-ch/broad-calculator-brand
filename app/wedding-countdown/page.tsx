import { DateCountdown } from "@/components/tools/countdown-tools";
import { ToolPage, toolMetadata } from "@/components/tools/tool-page";

export const metadata = toolMetadata("wedding-countdown");

export default function Page() {
  return (
    <ToolPage slug="wedding-countdown">
      <DateCountdown title="Wedding Countdown" dateLabel="Wedding date" time="optional" eventName="the wedding" />
    </ToolPage>
  );
}
