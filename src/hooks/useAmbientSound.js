// Plays the soft background hum while a session screen is open and sound is on.
// It fades out whenever `isPlaying` is false (pause, break, check-in) and when the screen closes.
import { useEffect } from "react";
import { setAmbientLevel } from "../audio/ambientSound";

export function useAmbientSound(soundLevel, isPlaying) {
  useEffect(() => {
    setAmbientLevel(isPlaying ? soundLevel : "off");
  }, [soundLevel, isPlaying]);

  useEffect(() => () => setAmbientLevel("off"), []);
}
