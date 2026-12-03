import { TimeToDecimal } from "@/components/tools/conversion-tools";
import { ToolPage, toolMetadata } from "@/components/tools/tool-page";

export const metadata = toolMetadata("time-to-decimal");

export default function Page() {
  return (
    <ToolPage slug="time-to-decimal">
      <TimeToDecimal />
    </ToolPage>
  );
}
