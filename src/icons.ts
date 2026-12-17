import { Icon, Color } from "@raycast/api";
import { Channel } from "./stories";
export const icons: Record<Channel, { source: Icon; tintColor: Color }> = {
  pain: { source: Icon.Bolt, tintColor: Color.Orange },
  switching: { source: Icon.ArrowLeftRight, tintColor: Color.Green },
  repos: { source: Icon.LineChart, tintColor: Color.Purple },
  launches: { source: Icon.Rocket, tintColor: Color.Yellow },
  requests: { source: Icon.LightBulb, tintColor: Color.Blue },
};
