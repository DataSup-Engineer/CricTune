// Connects to our Python FastAPI backend to use Google Cloud TTS
let currentAudio = null;

export const synthesizeAndPlay = async (text, voiceName = "en-US-Journey-F") => {
  try {
    // Stop any currently playing audio
    stopAudio();

    const response = await fetch('/api/synthesize', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({ text, voice_name: voiceName }),
    });

    if (!response.ok) {
      throw new Error(`API error: ${response.statusText}`);
    }

    const data = await response.json();
    
    if (data.audioContent) {
      // Decode base64 to binary and play
      const audioSrc = `data:audio/mp3;base64,${data.audioContent}`;
      currentAudio = new Audio(audioSrc);
      
      // Play and handle promise rejection if user hasn't interacted with page yet
      currentAudio.play().catch(e => {
        console.warn("Audio play blocked by browser (needs user interaction first):", e);
      });
    }
  } catch (error) {
    console.error("Error synthesizing speech:", error);
  }
};

export const stopAudio = () => {
  if (currentAudio) {
    currentAudio.pause();
    currentAudio.currentTime = 0;
    currentAudio = null;
  }
};
