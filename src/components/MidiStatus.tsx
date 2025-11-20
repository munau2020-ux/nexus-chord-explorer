import { Circle } from "lucide-react";
import { cn } from "@/lib/utils";

interface MidiStatusProps {
  isConnected: boolean;
}

export const MidiStatus = ({ isConnected }: MidiStatusProps) => {
  return (
    <div className="flex items-center gap-2 px-4 py-2 bg-card border border-border rounded-lg">
      <Circle
        className={cn(
          "w-3 h-3 fill-current",
          isConnected ? "text-primary animate-pulse" : "text-muted-foreground"
        )}
      />
      <span className="text-sm font-medium">
        {isConnected ? "MIDI Connected" : "MIDI Disconnected"}
      </span>
    </div>
  );
};
