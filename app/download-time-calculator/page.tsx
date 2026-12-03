import { DownloadTime } from "@/components/tools/duration-tools";
import { ToolPage, toolMetadata } from "@/components/tools/tool-page";

export const metadata = toolMetadata("download-time-calculator");

export default function Page() {
  return (
    <ToolPage slug="download-time-calculator">
      <DownloadTime />
    </ToolPage>
  );
}
