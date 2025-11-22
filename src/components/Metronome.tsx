import { useState, useEffect, useRef } from "react";
import { Button } from "./ui/button";
import { Play, Pause } from "lucide-react";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "./ui/select";
import { Slider } from "./ui/slider";

interface MetronomeProps {
  onBeat: (beat: number, measure: number) => void;
}

export const Metronome = ({ onBeat }: MetronomeProps) => {
  const [isPlaying, setIsPlaying] = useState(false);
  const [tempo, setTempo] = useState(120);
  const [timeSignature, setTimeSignature] = useState("4/4");
  const [currentBeat, setCurrentBeat] = useState(1);
  const [currentMeasure, setCurrentMeasure] = useState(1);
  
  const intervalRef = useRef<number | null>(null);
  const audioContextRef = useRef<AudioContext | null>(null);

  const beatsPerMeasure = parseInt(timeSignature.split("/")[0]);

  useEffect(() => {
    audioContextRef.current = new (window.AudioContext || (window as any).webkitAudioContext)();
    return () => {
      if (audioContextRef.current) {
        audioContextRef.current.close();
      }
    };
  }, []);

  const playClick = (isDownbeat: boolean) => {
    if (!audioContextRef.current) return;
    
    const ctx = audioContextRef.current;
    const oscillator = ctx.createOscillator();
    const gainNode = ctx.createGain();
    
    oscillator.connect(gainNode);
    gainNode.connect(ctx.destination);
    
    oscillator.frequency.value = isDownbeat ? 800 : 600;
    gainNode.gain.value = 0.3;
    
    oscillator.start(ctx.currentTime);
    oscillator.stop(ctx.currentTime + 0.05);
  };

  useEffect(() => {
    if (isPlaying) {
      const interval = (60 / tempo) * 1000;
      
      intervalRef.current = window.setInterval(() => {
        setCurrentBeat((prevBeat) => {
          const nextBeat = prevBeat >= beatsPerMeasure ? 1 : prevBeat + 1;
          const isDownbeat = nextBeat === 1;
          
          playClick(isDownbeat);
          
          if (nextBeat === 1) {
            setCurrentMeasure((prevMeasure) => prevMeasure + 1);
          }
          
          onBeat(nextBeat, currentMeasure);
          return nextBeat;
        });
      }, interval);
    } else {
      if (intervalRef.current) {
        clearInterval(intervalRef.current);
      }
    }

    return () => {
      if (intervalRef.current) {
        clearInterval(intervalRef.current);
      }
    };
  }, [isPlaying, tempo, beatsPerMeasure, currentMeasure, onBeat]);

  const handlePlayPause = () => {
    setIsPlaying(!isPlaying);
    if (!isPlaying) {
      setCurrentBeat(1);
      setCurrentMeasure(1);
    }
  };

  const handleReset = () => {
    setIsPlaying(false);
    setCurrentBeat(1);
    setCurrentMeasure(1);
  };

  return (
    <div className="flex items-center gap-6 p-4 bg-card border border-border rounded-lg">
      <div className="flex items-center gap-2">
        <Button
          variant="outline"
          size="icon"
          onClick={handlePlayPause}
          className="h-10 w-10"
        >
          {isPlaying ? <Pause className="h-4 w-4" /> : <Play className="h-4 w-4" />}
        </Button>
        <Button variant="outline" size="sm" onClick={handleReset}>
          Reset
        </Button>
      </div>

      <div className="flex items-center gap-4">
        <div className="flex flex-col items-center">
          <div className="text-xs text-muted-foreground mb-1">Measure</div>
          <div className="text-2xl font-mono font-semibold min-w-[3rem] text-center">
            {currentMeasure}
          </div>
        </div>
        
        <div className="text-2xl text-muted-foreground">:</div>
        
        <div className="flex flex-col items-center">
          <div className="text-xs text-muted-foreground mb-1">Beat</div>
          <div className="text-2xl font-mono font-semibold min-w-[2rem] text-center">
            {currentBeat}
          </div>
        </div>
      </div>

      <div className="flex items-center gap-3">
        <div className="flex flex-col gap-1">
          <label className="text-xs text-muted-foreground">Tempo</label>
          <div className="flex items-center gap-2">
            <Slider
              value={[tempo]}
              onValueChange={(value) => setTempo(value[0])}
              min={40}
              max={240}
              step={1}
              className="w-32"
            />
            <span className="text-sm font-mono font-semibold min-w-[3rem]">
              {tempo} BPM
            </span>
          </div>
        </div>

        <div className="flex flex-col gap-1">
          <label className="text-xs text-muted-foreground">Time Signature</label>
          <Select value={timeSignature} onValueChange={setTimeSignature}>
            <SelectTrigger className="w-20">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="2/4">2/4</SelectItem>
              <SelectItem value="3/4">3/4</SelectItem>
              <SelectItem value="4/4">4/4</SelectItem>
              <SelectItem value="5/4">5/4</SelectItem>
              <SelectItem value="6/8">6/8</SelectItem>
              <SelectItem value="7/8">7/8</SelectItem>
              <SelectItem value="9/8">9/8</SelectItem>
              <SelectItem value="12/8">12/8</SelectItem>
            </SelectContent>
          </Select>
        </div>
      </div>
    </div>
  );
};
