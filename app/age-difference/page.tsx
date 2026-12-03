import { AgeDifference } from "@/components/tools/date-tools";
import { ToolPage, toolMetadata } from "@/components/tools/tool-page";

export const metadata = toolMetadata("age-difference");

export default function Page() {
  return (
    <ToolPage slug="age-difference">
      <AgeDifference />
    </ToolPage>
  );
}
