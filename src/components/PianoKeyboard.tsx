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

    // Get container width for responsive piano
    const containerWidth = containerRef.current.offsetWidth || 1200;
    const pianoHeight = 140;

    // Create NexusUI Piano
    pianoRef.current = new Nexus.Piano(containerRef.current, {
      size: [containerWidth - 40, pianoHeight],
      mode: "button",
      lowNote: 21, // A0
      highNote: 108, // C8
    });

    // Style the piano with light theme colors
    pianoRef.current.colorize("accent", "#4d9fff"); // Light blue for active notes
    pianoRef.current.colorize("fill", "#ffffff"); // White keys
    pianoRef.current.colorize("mediumLight", "#000000"); // Black keys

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
    <div className="flex justify-center items-center py-4 w-full">
      <div ref={containerRef} className="piano-container w-full px-5" />
    </div>
  );
};
