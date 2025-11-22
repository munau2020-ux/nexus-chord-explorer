import { useState, useEffect, useRef } from "react";
import { useMidiInput } from "@/hooks/useMidiInput";
import { analyzeChord } from "@/lib/musicTheory";
import { PianoKeyboard } from "@/components/PianoKeyboard";
import { ChordDisplay } from "@/components/ChordDisplay";
import { Metronome } from "@/components/Metronome";
import { ChordTimeline } from "@/components/ChordTimeline";

interface ChordChange {
  chord: string;
  measure: number;
  beat: number;
  timestamp: number;
}

const Index = () => {
  const { activeNotes } = useMidiInput();
  const analysis = analyzeChord(activeNotes);
  const [chordChanges, setChordChanges] = useState<ChordChange[]>([]);
  const previousChordRef = useRef<string>("");
  const currentBeatRef = useRef({ measure: 1, beat: 1 });

  useEffect(() => {
    const currentChord = analysis?.primaryName || "";
    
    if (currentChord && currentChord !== previousChordRef.current) {
      const newChange: ChordChange = {
        chord: currentChord,
        measure: currentBeatRef.current.measure,
        beat: currentBeatRef.current.beat,
        timestamp: Date.now(),
      };
      
      setChordChanges((prev) => [...prev, newChange]);
      previousChordRef.current = currentChord;
    }
  }, [analysis]);

  const handleBeat = (beat: number, measure: number) => {
    currentBeatRef.current = { measure, beat };
  };

  return (
    <div className="min-h-screen bg-background text-foreground flex flex-col">
      {/* Main Content - Chord Analysis */}
      <div className="flex-1 flex items-center justify-center px-6 py-8">
        <div className="w-full max-w-6xl space-y-6">
          <Metronome onBeat={handleBeat} />
          <ChordTimeline chordChanges={chordChanges} />
          <ChordDisplay analysis={analysis} activeNotes={activeNotes} />
        </div>
      </div>

      {/* Piano Keyboard - Fixed at Bottom */}
      <div className="border-t border-border w-full bg-card">
        <div className="max-w-6xl mx-auto">
          <PianoKeyboard activeNotes={activeNotes} />
        </div>
      </div>
    </div>
  );
};

export default Index;
