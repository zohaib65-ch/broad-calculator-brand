import { MinutesToHms } from "@/components/tools/conversion-tools";
import { ToolPage, toolMetadata } from "@/components/tools/tool-page";

export const metadata = toolMetadata("minutes-to-hhmmss");

export default function Page() {
  return (
    <ToolPage slug="minutes-to-hhmmss">
      <MinutesToHms />
    </ToolPage>
  );
}
