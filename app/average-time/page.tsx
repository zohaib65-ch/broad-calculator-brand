import { AverageTime } from "@/components/tools/duration-tools";
import { ToolPage, toolMetadata } from "@/components/tools/tool-page";

export const metadata = toolMetadata("average-time");

export default function Page() {
  return (
    <ToolPage slug="average-time">
      <AverageTime />
    </ToolPage>
  );
}
