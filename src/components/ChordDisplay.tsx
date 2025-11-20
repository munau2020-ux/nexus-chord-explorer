import { ChordAnalysis } from "@/lib/musicTheory";
import { StaffNotation } from "./StaffNotation";

interface ChordDisplayProps {
  analysis: ChordAnalysis | null;
  activeNotes: number[];
}

export const ChordDisplay = ({ analysis, activeNotes }: ChordDisplayProps) => {
  return (
    <div className="flex items-center justify-center gap-16 py-8">
      {/* Left: Staff Notation */}
      <div className="flex flex-col items-center">
        <div className="text-xs text-muted-foreground mb-4">Key: No Key</div>
        {activeNotes.length > 0 ? (
          <StaffNotation notes={activeNotes} />
        ) : (
          <div className="w-[180px] h-[280px] flex items-center justify-center text-muted-foreground text-sm">
            Play some notes
          </div>
        )}
      </div>

      {/* Right: Chord Names */}
      <div className="flex flex-col items-start space-y-4">
        {analysis ? (
          <>
            <div className="space-y-1">
              <h2 className="text-7xl font-light tracking-tight">
                {analysis.primaryName}
              </h2>
              {analysis.alternateNames.length > 0 && (
                <div className="space-y-0.5 text-muted-foreground text-base">
                  {analysis.alternateNames.map((name, i) => (
                    <div key={i}>{name}</div>
                  ))}
                </div>
              )}
            </div>
          </>
        ) : (
          <div className="text-7xl font-light text-muted-foreground/30">—</div>
        )}
      </div>
    </div>
  );
};
