from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
from google.cloud import texttospeech
import base64
import os
from dotenv import load_dotenv

load_dotenv()

app = FastAPI()

# Allow CORS for local development
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],  # In production, specify the actual frontend URL
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

class SynthesizeRequest(BaseModel):
    text: str
    voice_name: str = "en-US-Journey-F" # Default voice

@app.post("/api/synthesize")
async def synthesize_speech(request: SynthesizeRequest):
    try:
        # Check if Google credentials are set (or if we are on GCP where it's implicit)
        # Note: To work locally, GOOGLE_APPLICATION_CREDENTIALS environment variable must be set.
        client = texttospeech.TextToSpeechClient()

        synthesis_input = texttospeech.SynthesisInput(text=request.text)

        # Build the voice request, select the language code and the voice
        voice = texttospeech.VoiceSelectionParams(
            language_code="en-US",
            name=request.voice_name
        )

        # Select the type of audio file you want returned
        audio_config = texttospeech.AudioConfig(
            audio_encoding=texttospeech.AudioEncoding.MP3
        )

        response = client.synthesize_speech(
            input=synthesis_input, voice=voice, audio_config=audio_config
        )

        # Encode binary audio data to base64 string
        audio_base64 = base64.b64encode(response.audio_content).decode('utf-8')

        return {"audioContent": audio_base64}
        
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))

@app.get("/api/health")
async def health_check():
    return {"status": "ok"}
