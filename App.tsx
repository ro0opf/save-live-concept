import { SafeAreaProvider } from "react-native-safe-area-context";
import { Shell } from "./src/components/Shell";
import { LiveProvider, useLive } from "./src/live";
import { CalendarScreen } from "./src/screens/CalendarScreen";
import { LiveScreen } from "./src/screens/LiveScreen";
import { NewsScreen } from "./src/screens/NewsScreen";

export default function App() {
  return <SafeAreaProvider><LiveProvider><Shell><Screen /></Shell></LiveProvider></SafeAreaProvider>;
}

function Screen() {
  const { tab } = useLive();
  return tab === "calendar" ? <CalendarScreen /> : tab === "live" ? <LiveScreen /> : <NewsScreen />;
}
