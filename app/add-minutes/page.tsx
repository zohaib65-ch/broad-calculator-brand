import { AddTime } from "@/components/tools/date-tools";
import { ToolPage, toolMetadata } from "@/components/tools/tool-page";

export const metadata = toolMetadata("add-minutes");

export default function Page() {
  return (
    <ToolPage slug="add-minutes">
      <AddTime mode="minutes" />
    </ToolPage>
  );
}
