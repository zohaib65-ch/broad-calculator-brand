import { BirthdayCountdown } from "@/components/tools/countdown-tools";
import { ToolPage, toolMetadata } from "@/components/tools/tool-page";

export const metadata = toolMetadata("birthday-countdown");

export default function Page() {
  return (
    <ToolPage slug="birthday-countdown">
      <BirthdayCountdown />
    </ToolPage>
  );
}
