import Svg, { Circle, Path, Rect } from "react-native-svg";

export type IconName = "news" | "calendar" | "live" | "bell" | "play" | "pause" | "close" | "left" | "right" | "star" | "sound" | "video";
type Props = { name: IconName; size?: number; color: string };

export function Icon({ name, size = 24, color }: Props) {
  const line = { stroke: color, strokeWidth: 2, strokeLinecap: "round", strokeLinejoin: "round", fill: "none" } as const;
  return (
    <Svg width={size} height={size} viewBox="0 0 24 24" aria-hidden>
      {name === "news" && <><Rect x="4" y="5" width="16" height="14" rx="2.5" {...line} /><Path d="M8 9.5h8M8 13h8M8 16h4" {...line} strokeWidth={1.8} /></>}
      {name === "calendar" && <><Rect x="4" y="5.5" width="16" height="14.5" rx="2.5" {...line} /><Path d="M8 3.5v4M16 3.5v4M4 10.5h16" {...line} /></>}
      {name === "live" && <><Circle cx="12" cy="12" r="2.4" fill={color} /><Path d="M7.8 16.2a6 6 0 0 1 0-8.4M16.2 7.8a6 6 0 0 1 0 8.4M4.9 19.1a10 10 0 0 1 0-14.2M19.1 4.9a10 10 0 0 1 0 14.2" {...line} /></>}
      {name === "bell" && <Path d="M6 16.5V11a6 6 0 0 1 12 0v5.5l1.5 1.5h-15zM10 21h4" {...line} />}
      {name === "play" && <Path d="M8 5.6v12.8a.8.8 0 0 0 1.2.7l10-6.4a.8.8 0 0 0 0-1.4l-10-6.4a.8.8 0 0 0-1.2.7z" fill={color} />}
      {name === "pause" && <><Rect x="6.5" y="5" width="4" height="14" rx="1.2" fill={color} /><Rect x="13.5" y="5" width="4" height="14" rx="1.2" fill={color} /></>}
      {name === "close" && <Path d="M6.5 6.5l11 11M17.5 6.5l-11 11" {...line} />}
      {name === "left" && <Path d="M14.5 6l-6 6 6 6" {...line} />}
      {name === "right" && <Path d="M9.5 6l6 6-6 6" {...line} />}
      {name === "star" && <Path d="M12 3.6l2.6 5.3 5.8.8-4.2 4.1 1 5.8-5.2-2.7-5.2 2.7 1-5.8-4.2-4.1 5.8-.8z" fill={color} />}
      {name === "sound" && <Path d="M4.5 9.5v5h3.2l4.8 4v-13l-4.8 4zM16 9a4.2 4.2 0 0 1 0 6M18.6 6.4a8 8 0 0 1 0 11.2" {...line} />}
      {name === "video" && <><Rect x="3.5" y="6" width="17" height="12" rx="2.5" {...line} /><Path d="M10.3 9.5v5l4.2-2.5z" fill={color} /></>}
    </Svg>
  );
}
