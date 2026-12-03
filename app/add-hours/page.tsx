import { AddTime } from "@/components/tools/date-tools";
import { ToolPage, toolMetadata } from "@/components/tools/tool-page";

export const metadata = toolMetadata("add-hours");

export default function Page() {
  return (
    <ToolPage slug="add-hours">
      <AddTime mode="hours" />
    </ToolPage>
  );
}
