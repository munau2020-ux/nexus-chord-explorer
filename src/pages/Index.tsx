import { useMidiInput } from "@/hooks/useMidiInput";
import { analyzeChord } from "@/lib/musicTheory";
import { PianoKeyboard } from "@/components/PianoKeyboard";
import { ChordDisplay } from "@/components/ChordDisplay";

const Index = () => {
  const { activeNotes } = useMidiInput();
  const analysis = analyzeChord(activeNotes);

  return (
    <div className="min-h-screen bg-background text-foreground flex flex-col">
      {/* Main Content - Chord Analysis */}
      <div className="flex-1 flex items-center justify-center px-6 py-12">
        <div className="w-full max-w-6xl">
          <ChordDisplay analysis={analysis} activeNotes={activeNotes} />
        </div>
      </div>

      {/* Piano Keyboard - Fixed at Bottom */}
      <div className="border-t border-border w-full">
        <PianoKeyboard activeNotes={activeNotes} />
      </div>
    </div>
  );
};

export default Index;
