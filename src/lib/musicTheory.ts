import { Chord, Note } from "tonal";

export interface ChordAnalysis {
  primaryName: string;
  alternateNames: string[];
  notes: string[];
  quality: string;
}

export function analyzeChord(midiNotes: number[]): ChordAnalysis | null {
  if (midiNotes.length < 2) return null;

  // Convert MIDI numbers to note names
  const noteNames = midiNotes.map(midi => Note.fromMidi(midi));
  
  // Detect chord
  const detected = Chord.detect(noteNames);
  
  if (detected.length === 0) {
    return {
      primaryName: noteNames.join(" + "),
      alternateNames: ["Interval/Notes"],
      notes: noteNames,
      quality: "Unknown"
    };
  }

  // Get primary chord
  const primaryChord = Chord.get(detected[0]);
  
  // Generate alternate interpretations
  const alternateNames: string[] = [];
  
  // Add other detected chords
  detected.slice(1, 4).forEach(name => {
    alternateNames.push(name);
  });
  
  // Try inversions
  for (let i = 1; i < noteNames.length && alternateNames.length < 3; i++) {
    const inverted = [...noteNames.slice(i), ...noteNames.slice(0, i)];
    const invertedDetected = Chord.detect(inverted);
    if (invertedDetected.length > 0 && !alternateNames.includes(invertedDetected[0])) {
      alternateNames.push(invertedDetected[0] + " (inv.)");
    }
  }
  
  // Try enharmonic equivalents
  if (alternateNames.length < 3) {
    const enharmonic = noteNames.map(note => Note.enharmonic(note));
    const enharmonicDetected = Chord.detect(enharmonic);
    enharmonicDetected.forEach(name => {
      if (alternateNames.length < 3 && !alternateNames.includes(name) && name !== detected[0]) {
        alternateNames.push(name);
      }
    });
  }

  // Fill with quality descriptions if needed
  if (alternateNames.length < 3) {
    const qualities = [
      `${primaryChord.quality} quality`,
      `${noteNames.length} note chord`,
      primaryChord.empty ? "Custom voicing" : primaryChord.type
    ];
    qualities.forEach(q => {
      if (alternateNames.length < 3 && !alternateNames.includes(q)) {
        alternateNames.push(q);
      }
    });
  }

  return {
    primaryName: detected[0],
    alternateNames: alternateNames.slice(0, 3),
    notes: noteNames,
    quality: primaryChord.quality || "Custom"
  };
}

export function midiToNoteName(midi: number): string {
  return Note.fromMidi(midi);
}
