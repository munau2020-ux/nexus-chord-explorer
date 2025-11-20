import { useMidiInput } from "@/hooks/useMidiInput";
import { analyzeChord } from "@/lib/musicTheory";
import { PianoKeyboard } from "@/components/PianoKeyboard";
import { ChordDisplay } from "@/components/ChordDisplay";
import { MidiStatus } from "@/components/MidiStatus";
import { Music2 } from "lucide-react";

const Index = () => {
  const { activeNotes, isConnected } = useMidiInput();
  const analysis = analyzeChord(activeNotes);

  return (
    <div className="min-h-screen bg-background text-foreground flex flex-col">
      {/* Header */}
      <div className="flex items-center justify-between p-6 border-b border-border/50">
        <div className="flex items-center gap-3">
          <div className="p-3 bg-primary/10 rounded-lg shadow-[0_0_20px_hsl(var(--primary)/0.3)]">
            <Music2 className="w-8 h-8 text-primary" />
          </div>
          <div>
            <h1 className="text-3xl font-bold bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
              Chordie
            </h1>
            <p className="text-muted-foreground text-sm">Real-time MIDI chord analyzer</p>
          </div>
        </div>
        <MidiStatus isConnected={isConnected} />
      </div>

      {/* Main Content - Chord Analysis */}
      <div className="flex-1 flex items-center justify-center p-6">
        <div className="w-full max-w-4xl">
          <ChordDisplay analysis={analysis} />
        </div>
      </div>

      {/* Piano Keyboard - Fixed at Bottom */}
      <div className="border-t border-border/50 bg-card/50 backdrop-blur-sm">
        <PianoKeyboard activeNotes={activeNotes} />
      </div>
    </div>
  );
};

export default Index;
