import { YOUTUBE_VIDEO_ID } from "../config";
import { PlayerPlaceholder } from "./PlayerPlaceholder";

/** YouTube가 제공하는 플레이어를 그대로 보여준다. 화면을 떠나면 함께 사라지므로 뒤에서 재생되지 않는다. */
export function YouTubePlayer() {
  if (!YOUTUBE_VIDEO_ID) return <PlayerPlaceholder />;
  return (
    <iframe
      title="라이브 방송"
      src={`https://www.youtube.com/embed/${encodeURIComponent(YOUTUBE_VIDEO_ID)}?playsinline=1&rel=0`}
      allow="autoplay; encrypted-media; picture-in-picture; fullscreen"
      referrerPolicy="strict-origin-when-cross-origin"
      style={{ width: "100%", height: "100%", border: 0, display: "block" }}
    />
  );
}
