import { DecimalHoursToHms } from "@/components/tools/conversion-tools";
import { ToolPage, toolMetadata } from "@/components/tools/tool-page";

export const metadata = toolMetadata("decimal-hours-to-hhmmss");

export default function Page() {
  return (
    <ToolPage slug="decimal-hours-to-hhmmss">
      <DecimalHoursToHms />
    </ToolPage>
  );
}
