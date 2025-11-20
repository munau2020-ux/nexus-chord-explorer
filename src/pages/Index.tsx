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
    <div className="min-h-screen bg-background text-foreground p-6">
      <div className="max-w-7xl mx-auto space-y-6">
        {/* Header */}
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="p-3 bg-primary/10 rounded-lg">
              <Music2 className="w-8 h-8 text-primary" />
            </div>
            <div>
              <h1 className="text-3xl font-bold">Chordie</h1>
              <p className="text-muted-foreground">Real-time MIDI chord analyzer</p>
            </div>
          </div>
          <MidiStatus isConnected={isConnected} />
        </div>

        {/* Main Content */}
        <div className="grid lg:grid-cols-2 gap-6">
          {/* Chord Analysis */}
          <div className="lg:col-span-1">
            <ChordDisplay analysis={analysis} />
          </div>

          {/* Piano Keyboard */}
          <div className="lg:col-span-1">
            <PianoKeyboard activeNotes={activeNotes} />
          </div>
        </div>

        {/* Instructions */}
        {!isConnected && (
          <div className="p-6 bg-muted/50 border border-border rounded-lg">
            <h3 className="font-semibold mb-2">Getting Started</h3>
            <ul className="text-sm text-muted-foreground space-y-1">
              <li>• Connect your Alesis Q88 or any MIDI keyboard to your computer</li>
              <li>• Grant MIDI permissions when prompted by your browser</li>
              <li>• Play notes and watch the real-time chord analysis</li>
              <li>• See multiple interpretations of your chord voicings</li>
            </ul>
          </div>
        )}
      </div>
    </div>
  );
};

export default Index;
