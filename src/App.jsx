import { Header } from "./ui/Header";
import { TaskPanel } from "./ui/TaskPanel";
import { TimerPanel } from "./ui/TimerPanel";

export default function App() {
  return (
    <div className="container">
      <Header />
      <main className="grid">
        <TaskPanel />
        <TimerPanel />

      </main>
    </div>
  );
}