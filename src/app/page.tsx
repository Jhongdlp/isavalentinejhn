import { Envelope } from "@/components/Envelope";
import { BackgroundDecorations } from "@/components/BackgroundDecorations";

export default function Home() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center bg-gradient-to-br from-rose-100 via-rose-200 to-pink-300 bg-grain overflow-hidden relative selection:bg-rose-200">
      <BackgroundDecorations />
      <div className="z-10">
        <Envelope />
      </div>
    </main>
  );
}
