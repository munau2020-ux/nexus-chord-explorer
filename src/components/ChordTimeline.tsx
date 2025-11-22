import { ChordAnalysis } from "@/lib/musicTheory";

interface ChordChange {
  chord: string;
  measure: number;
  beat: number;
  timestamp: number;
}

interface ChordTimelineProps {
  chordChanges: ChordChange[];
}

export const ChordTimeline = ({ chordChanges }: ChordTimelineProps) => {
  if (chordChanges.length === 0) {
    return (
      <div className="p-4 bg-card border border-border rounded-lg">
        <div className="text-sm text-muted-foreground text-center">
          Start the metronome and play chords to track changes
        </div>
      </div>
    );
  }

  return (
    <div className="p-4 bg-card border border-border rounded-lg">
      <h3 className="text-sm font-semibold mb-3">Chord Timeline</h3>
      <div className="flex flex-wrap gap-2">
        {chordChanges.slice(-8).map((change, index) => (
          <div
            key={index}
            className="px-3 py-2 bg-secondary rounded border border-border"
          >
            <div className="font-semibold text-sm">{change.chord}</div>
            <div className="text-xs text-muted-foreground">
              {change.measure}:{change.beat}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
