import { TwentyFourToTwelve } from "@/components/tools/conversion-tools";
import { ToolPage, toolMetadata } from "@/components/tools/tool-page";

export const metadata = toolMetadata("24-hour-to-12-hour");

export default function Page() {
  return (
    <ToolPage slug="24-hour-to-12-hour">
      <TwentyFourToTwelve />
    </ToolPage>
  );
}
