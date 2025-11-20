import { useMemo } from "react";
import { Note } from "tonal";

interface StaffNotationProps {
  notes: number[];
}

export const StaffNotation = ({ notes }: StaffNotationProps) => {
  const displayNotes = useMemo(() => {
    return notes.map(midi => {
      const note = Note.fromMidi(midi);
      const noteName = Note.get(note).pc + Note.get(note).oct;
      return { midi, name: noteName };
    }).sort((a, b) => b.midi - a.midi); // Sort high to low
  }, [notes]);

  return (
    <div className="flex items-center justify-center p-8">
      <div className="relative">
        {/* Treble Clef Staff */}
        <svg width="180" height="140" viewBox="0 0 180 140" className="mr-8">
          {/* Treble Staff Lines */}
          {[30, 45, 60, 75, 90].map((y, i) => (
            <line
              key={`treble-${i}`}
              x1="40"
              y1={y}
              x2="180"
              y2={y}
              stroke="currentColor"
              strokeWidth="1.5"
              className="text-foreground"
            />
          ))}
          
          {/* Treble Clef Symbol */}
          <text
            x="5"
            y="85"
            fontSize="80"
            fontFamily="serif"
            className="text-foreground"
          >
            𝄞
          </text>

          {/* Notes on Treble */}
          {displayNotes.filter(n => n.midi >= 60).map((note, i) => {
            const y = getNoteY(note.midi, true);
            return (
              <g key={`treble-note-${i}`}>
                <ellipse
                  cx={100 + (i * 20)}
                  cy={y}
                  rx="8"
                  ry="6"
                  fill="currentColor"
                  className="text-foreground"
                  transform={`rotate(-20 ${100 + (i * 20)} ${y})`}
                />
                {/* Ledger lines if needed */}
                {(y < 30 || y > 90) && (
                  <line
                    x1={90 + (i * 20)}
                    y1={y}
                    x2={110 + (i * 20)}
                    y2={y}
                    stroke="currentColor"
                    strokeWidth="1.5"
                    className="text-foreground"
                  />
                )}
              </g>
            );
          })}
        </svg>

        {/* Bass Clef Staff */}
        <svg width="180" height="140" viewBox="0 0 180 140">
          {/* Bass Staff Lines */}
          {[30, 45, 60, 75, 90].map((y, i) => (
            <line
              key={`bass-${i}`}
              x1="40"
              y1={y}
              x2="180"
              y2={y}
              stroke="currentColor"
              strokeWidth="1.5"
              className="text-foreground"
            />
          ))}
          
          {/* Bass Clef Symbol */}
          <text
            x="5"
            y="75"
            fontSize="60"
            fontFamily="serif"
            className="text-foreground"
          >
            𝄢
          </text>

          {/* Notes on Bass */}
          {displayNotes.filter(n => n.midi < 60).map((note, i) => {
            const y = getNoteY(note.midi, false);
            return (
              <g key={`bass-note-${i}`}>
                <ellipse
                  cx={100 + (i * 20)}
                  cy={y}
                  rx="8"
                  ry="6"
                  fill="currentColor"
                  className="text-foreground"
                  transform={`rotate(-20 ${100 + (i * 20)} ${y})`}
                />
                {/* Ledger lines if needed */}
                {(y < 30 || y > 90) && (
                  <line
                    x1={90 + (i * 20)}
                    y1={y}
                    x2={110 + (i * 20)}
                    y2={y}
                    stroke="currentColor"
                    strokeWidth="1.5"
                    className="text-foreground"
                  />
                )}
              </g>
            );
          })}
        </svg>
      </div>
    </div>
  );
};

// Helper function to calculate note Y position on staff
function getNoteY(midi: number, isTreble: boolean): number {
  const baseNote = isTreble ? 71 : 50; // B4 for treble, D3 for bass
  const diff = baseNote - midi;
  const y = 60 + (diff * 3.75); // 3.75 pixels per half step
  return y;
}
