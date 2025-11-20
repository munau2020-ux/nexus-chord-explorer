import { ChordAnalysis } from "@/lib/musicTheory";
import { Card } from "./ui/card";
import { Music } from "lucide-react";

interface ChordDisplayProps {
  analysis: ChordAnalysis | null;
}

export const ChordDisplay = ({ analysis }: ChordDisplayProps) => {
  if (!analysis) {
    return (
      <div className="flex flex-col items-center justify-center h-full gap-4 text-muted-foreground">
        <Music className="w-16 h-16 opacity-30" />
        <p className="text-lg">Play some notes on your MIDI keyboard</p>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Primary Chord */}
      <Card className="p-8 bg-gradient-to-br from-card to-card/50 border-primary/20 relative overflow-hidden">
        <div className="absolute inset-0 bg-primary/5 blur-3xl" />
        <div className="relative">
          <p className="text-sm text-muted-foreground uppercase tracking-wider mb-2">
            Primary Chord
          </p>
          <h1 className="text-6xl font-bold text-primary mb-4 tracking-tight">
            {analysis.primaryName}
          </h1>
          <div className="flex gap-2 flex-wrap">
            {analysis.notes.map((note, i) => (
              <span
                key={i}
                className="px-3 py-1 bg-secondary text-secondary-foreground rounded-full text-sm font-medium"
              >
                {note}
              </span>
            ))}
          </div>
        </div>
      </Card>

      {/* Alternate Interpretations */}
      <div>
        <h2 className="text-lg font-semibold mb-3 text-foreground">
          Alternate Interpretations
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
          {analysis.alternateNames.map((name, i) => (
            <Card
              key={i}
              className="p-4 bg-secondary/50 border-border hover:border-primary/50 transition-all"
            >
              <p className="text-xs text-muted-foreground mb-1">Option {i + 1}</p>
              <p className="text-lg font-semibold text-foreground">{name}</p>
            </Card>
          ))}
        </div>
      </div>
    </div>
  );
};
