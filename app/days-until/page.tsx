import { DateCountdown } from "@/components/tools/countdown-tools";
import { ToolPage, toolMetadata } from "@/components/tools/tool-page";

export const metadata = toolMetadata("days-until");

export default function Page() {
  return (
    <ToolPage slug="days-until">
      <DateCountdown title="Days Until" dateLabel="Date" time="none" eventName="that date" />
    </ToolPage>
  );
}
