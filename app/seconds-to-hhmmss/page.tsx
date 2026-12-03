import { SecondsToHms } from "@/components/tools/conversion-tools";
import { ToolPage, toolMetadata } from "@/components/tools/tool-page";

export const metadata = toolMetadata("seconds-to-hhmmss");

export default function Page() {
  return (
    <ToolPage slug="seconds-to-hhmmss">
      <SecondsToHms />
    </ToolPage>
  );
}
