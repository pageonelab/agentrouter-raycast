import { useRadar } from "./radar";
import { LaunchProps } from "@raycast/api";
import { Results } from "./results";

export default function Similar({
  launchContext,
}: LaunchProps<{ launchContext: { story?: string } }>) {
  const { pool, loading } = useRadar();
  if (
    loading &&
    launchContext?.story &&
    !pool.some((s) => s.id === launchContext.story)
  )
    return null;
  return <Results seed={pool.find((s) => s.id === launchContext?.story)} />;
}
