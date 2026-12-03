import { MilitaryTime } from "@/components/tools/conversion-tools";
import { ToolPage, toolMetadata } from "@/components/tools/tool-page";

export const metadata = toolMetadata("military-time");

export default function Page() {
  return (
    <ToolPage slug="military-time">
      <MilitaryTime />
    </ToolPage>
  );
}
