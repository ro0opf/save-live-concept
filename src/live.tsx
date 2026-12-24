import { setAudioModeAsync, useAudioPlayer, useAudioPlayerStatus } from "expo-audio";
import { createContext, useCallback, useContext, useEffect, useMemo, useState, type ReactNode } from "react";
import { INCOMING, INCOMING_INTERVAL_MS, type News } from "./data";

export type Tab = "news" | "calendar" | "live";
export type WatchMode = "video" | "radio";

type Live = {
  tab: Tab; goTo: (tab: Tab) => void;
  onAir: boolean;
  pushVisible: boolean; dismissPush: () => void;
  mode: WatchMode; setMode: (mode: WatchMode) => void;
  radioPlaying: boolean; toggleRadio: () => void; stopRadio: () => void;
  breaking: News[];
};

const Context = createContext<Live | null>(null);
/** 방송은 진행자가 켠다. 데모에서는 열고 나서 잠시 뒤에 켜진 것으로 친다. */
const ON_AIR_AFTER_MS = 2500;
const PUSH_MS = 8000;

export function LiveProvider({ children }: { children: ReactNode }) {
  const [tab, setTab] = useState<Tab>("news");
  const [onAir, setOnAir] = useState(false);
  const [pushVisible, setPushVisible] = useState(false);
  const [mode, setModeState] = useState<WatchMode>("video");
  const [arrived, setArrived] = useState(0);
  // 화면이 아니라 앱 최상단에 두어, 탭을 옮겨도 재생이 끊기지 않게 한다.
  const player = useAudioPlayer(require("../assets/radio-sample.m4a"));
  const { playing: radioPlaying } = useAudioPlayerStatus(player);

  useEffect(() => {
    player.loop = true;
    void setAudioModeAsync({ playsInSilentMode: true, shouldPlayInBackground: true }).catch(() => {});
  }, [player]);

  useEffect(() => {
    const timer = setTimeout(() => { setOnAir(true); setPushVisible(true); }, ON_AIR_AFTER_MS);
    return () => clearTimeout(timer);
  }, []);

  useEffect(() => {
    if (!pushVisible) return;
    const timer = setTimeout(() => setPushVisible(false), PUSH_MS);
    return () => clearTimeout(timer);
  }, [pushVisible]);

  useEffect(() => {
    if (!onAir || arrived >= INCOMING.length) return;
    const timer = setTimeout(() => setArrived(count => count + 1), INCOMING_INTERVAL_MS);
    return () => clearTimeout(timer);
  }, [onAir, arrived]);

  const goTo = useCallback((next: Tab) => {
    setTab(next);
    // 방송 화면에 들어가거나 이미 보고 나온 뒤에는 같은 알림을 띄우지 않는다.
    if (next === "live" || tab === "live") setPushVisible(false);
  }, [tab]);
  const setMode = useCallback((next: WatchMode) => {
    setModeState(next);
    if (next === "radio") player.play(); else player.pause();
  }, [player]);
  const stopRadio = useCallback(() => { player.pause(); setModeState("video"); }, [player]);
  const toggleRadio = useCallback(() => { if (player.playing) player.pause(); else player.play(); }, [player]);
  const dismissPush = useCallback(() => setPushVisible(false), []);

  const breaking = useMemo<News[]>(
    () => INCOMING.slice(0, arrived).map((item, index) => ({ ...item, minutesAgo: Math.floor((arrived - 1 - index) * INCOMING_INTERVAL_MS / 60000) })).reverse(),
    [arrived],
  );

  const value = useMemo(
    () => ({ tab, goTo, onAir, pushVisible: pushVisible && tab !== "live", dismissPush, mode, setMode, radioPlaying, toggleRadio, stopRadio, breaking }),
    [tab, goTo, onAir, pushVisible, dismissPush, mode, setMode, radioPlaying, toggleRadio, stopRadio, breaking],
  );
  return <Context value={value}>{children}</Context>;
}

export function useLive(): Live {
  const value = useContext(Context);
  if (!value) throw new Error("LiveProvider 안에서만 사용할 수 있습니다.");
  return value;
}
