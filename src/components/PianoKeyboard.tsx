import { useEffect, useRef } from "react";
// @ts-ignore
import Nexus from "nexusui";

interface PianoKeyboardProps {
  activeNotes: number[];
}

export const PianoKeyboard = ({ activeNotes }: PianoKeyboardProps) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const pianoRef = useRef<any>(null);

  useEffect(() => {
    if (!containerRef.current) return;

    // Create NexusUI Piano
    pianoRef.current = new Nexus.Piano(containerRef.current, {
      size: [800, 160],
      mode: "button",
      lowNote: 21, // A0
      highNote: 108, // C8
    });

    // Style the piano
    pianoRef.current.colorize("accent", "#00D9FF");
    pianoRef.current.colorize("fill", "#1a1e2e");

    return () => {
      if (pianoRef.current) {
        pianoRef.current.destroy();
      }
    };
  }, []);

  useEffect(() => {
    if (!pianoRef.current) return;

    // Clear all keys first
    pianoRef.current.keys.forEach((key: any) => {
      key.turnOff();
    });

    // Turn on active notes
    activeNotes.forEach(midiNote => {
      const key = pianoRef.current.keys.find((k: any) => k.note === midiNote);
      if (key) {
        key.turnOn();
      }
    });
  }, [activeNotes]);

  return (
    <div className="flex justify-center items-center bg-card rounded-lg p-6 border border-border shadow-lg">
      <div ref={containerRef} className="piano-container" />
    </div>
  );
};
