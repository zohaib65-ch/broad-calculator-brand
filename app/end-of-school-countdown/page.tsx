import { DateCountdown } from "@/components/tools/countdown-tools";
import { ToolPage, toolMetadata } from "@/components/tools/tool-page";

export const metadata = toolMetadata("end-of-school-countdown");

export default function Page() {
  return (
    <ToolPage slug="end-of-school-countdown">
      <DateCountdown title="End of School Countdown" dateLabel="Last day of school" time="optional" eventName="the end of school" />
    </ToolPage>
  );
}
