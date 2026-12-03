import { DateCountdown } from "@/components/tools/countdown-tools";
import { ToolPage, toolMetadata } from "@/components/tools/tool-page";

export const metadata = toolMetadata("start-of-school-countdown");

export default function Page() {
  return (
    <ToolPage slug="start-of-school-countdown">
      <DateCountdown title="Start of School Countdown" dateLabel="First day of school" time="optional" eventName="the start of school" />
    </ToolPage>
  );
}
