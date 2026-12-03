import { DateCountdown } from "@/components/tools/countdown-tools";
import { ToolPage, toolMetadata } from "@/components/tools/tool-page";

export const metadata = toolMetadata("time-until");

export default function Page() {
  return (
    <ToolPage slug="time-until">
      <DateCountdown title="Time Until" dateLabel="Date" time="required" eventName="that moment" />
    </ToolPage>
  );
}
