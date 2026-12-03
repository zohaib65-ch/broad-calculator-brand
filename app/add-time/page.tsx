import { AddTime } from "@/components/tools/date-tools";
import { ToolPage, toolMetadata } from "@/components/tools/tool-page";

export const metadata = toolMetadata("add-time");

export default function Page() {
  return (
    <ToolPage slug="add-time">
      <AddTime mode="time" />
    </ToolPage>
  );
}
