import { LaunchProps } from "@raycast/api";
import { Results } from "./results";
import { stories } from "./stories";
export default function Similar({
  launchContext,
}: LaunchProps<{ launchContext: { story?: string } }>) {
  return <Results seed={stories.find((s) => s.id === launchContext?.story)} />;
}
