import { useEffect, useState, useCallback } from "react";
import { toast } from "sonner";

export interface MidiMessage {
  command: number;
  note: number;
  velocity: number;
}

export function useMidiInput() {
  const [activeNotes, setActiveNotes] = useState<Set<number>>(new Set());
  const [midiAccess, setMidiAccess] = useState<any>(null);
  const [isConnected, setIsConnected] = useState(false);

  const handleMidiMessage = useCallback((event: any) => {
    const [command, note, velocity] = event.data;
    
    // Note on (144 = 0x90) or note on with velocity > 0
    if ((command === 144 || command === 128) && velocity > 0 && command === 144) {
      setActiveNotes(prev => new Set(prev).add(note));
    }
    // Note off (128 = 0x80) or note on with velocity 0
    else if (command === 128 || (command === 144 && velocity === 0)) {
      setActiveNotes(prev => {
        const newSet = new Set(prev);
        newSet.delete(note);
        return newSet;
      });
    }
  }, []);

  useEffect(() => {
    if (navigator.requestMIDIAccess) {
      navigator.requestMIDIAccess()
        .then(access => {
          setMidiAccess(access);
          
          // Connect to all inputs
          const inputs = Array.from(access.inputs.values());
          if (inputs.length > 0) {
            inputs.forEach(input => {
              input.onmidimessage = handleMidiMessage;
            });
            setIsConnected(true);
            toast.success(`MIDI connected: ${inputs.length} device(s) found`);
          } else {
            toast.info("No MIDI devices found. Connect your Alesis Q88 and refresh.");
          }

          // Listen for device changes
          access.onstatechange = (e: any) => {
            if (e.port.type === "input") {
              if (e.port.state === "connected") {
                e.port.onmidimessage = handleMidiMessage;
                setIsConnected(true);
                toast.success(`MIDI device connected: ${e.port.name}`);
              } else {
                setIsConnected(false);
                toast.info("MIDI device disconnected");
              }
            }
          };
        })
        .catch(err => {
          console.error("MIDI access failed:", err);
          toast.error("Could not access MIDI devices. Check browser permissions.");
        });
    } else {
      toast.error("Web MIDI API not supported in this browser");
    }
  }, [handleMidiMessage]);

  return { activeNotes: Array.from(activeNotes), isConnected, midiAccess };
}
