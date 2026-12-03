import { AddTime } from "@/components/tools/date-tools";
import { ToolPage, toolMetadata } from "@/components/tools/tool-page";

export const metadata = toolMetadata("add-days");

export default function Page() {
  return (
    <ToolPage slug="add-days">
      <AddTime mode="days" />
    </ToolPage>
  );
}
