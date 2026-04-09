import Calendar from "./components/Calendar";

export default function App() {
  return (
    <div className="min-h-screen bg-ink-50 flex items-center justify-center p-4 md:p-8">
      <div className="w-full max-w-5xl">
        <Calendar />
      </div>
    </div>
  );
}
