# 🏏 CricTune: Live AI Cricket Commentary

![CricTune Banner](https://via.placeholder.com/1200x400/0f172a/60a5fa?text=CricTune+AI+Commentary)

**CricTune** is a modern, full-stack application that transforms text-based cricket commentary into highly realistic, real-time voice broadcasts using **Google Cloud Vertex AI (Text-to-Speech)**. 

Built with a sleek, glassmorphism-inspired UI and a robust Python API, this project demonstrates end-to-end integration of cloud AI services with a modern web frontend.

---

## ✨ Features

- **🎙️ AI Voice Synthesis**: Powered by Google Cloud Text-to-Speech (Vertex AI), featuring multiple ultra-realistic voice models (Journey, Standard, Wavenet).
- **⚡ Real-time Simulation**: A mock backend service that streams ball-by-ball commentary dynamically.
- **🌗 Premium UI**: A highly responsive, dark-mode interface built with React, Vite, and custom CSS glassmorphism.
- **🐍 Scalable Backend**: A lightning-fast Python FastAPI backend that handles secure authentication with Google Cloud.
- **🔊 Live Audio Player**: Native HTML5 audio integration for seamless, gapless playback of Base64 encoded audio streams.

---

## 🏗️ Architecture Overview

```mermaid
graph LR
    A[Client UI<br/>React + Vite] -->|POST /api/synthesize| B(FastAPI Backend)
    B -->|Authenticate & Request| C{Google Cloud Vertex AI}
    C -->|Return Audio Stream| B
    B -->|Base64 Audio Response| A
    A -->|Play| D((Audio Output))
```

### Tech Stack
- **Frontend**: React.js, Vite, Vanilla CSS (Design Tokens, Animations)
- **Backend**: Python 3, FastAPI, Uvicorn, Pydantic
- **AI / Cloud**: Google Cloud Platform (GCP), Text-to-Speech API
- **Tooling**: Node.js, `dotenv`, `cors`

---

## 🚀 Getting Started

Follow these instructions to run the application locally.

### Prerequisites
- Node.js (v18+)
- Python (3.9+)
- A Google Cloud Project with the **Cloud Text-to-Speech API** enabled.
- A GCP Service Account JSON Key.

### 1. Backend Setup (FastAPI)

Navigate to the `server` directory, set up your Python environment, and install the dependencies:

```bash
cd server
python3 -m venv venv
source venv/bin/activate  # On Windows: venv\Scripts\activate
pip install -r requirements.txt
```

**Configure Google Cloud Credentials**:
1. Place your GCP Service Account JSON key inside the `server` directory (e.g., `credentials.json`).
2. Update the `.env` file in the `server` directory to point to your key:
   ```env
   GOOGLE_APPLICATION_CREDENTIALS="./credentials.json"
   ```

**Start the API**:
```bash
uvicorn main:app --reload --port 8000
```
*The backend will now be running on `http://localhost:8000`.*

### 2. Frontend Setup (React/Vite)

Open a new terminal and navigate to the `client` directory:

```bash
cd client
npm install
npm run dev
```
*The frontend will start on `http://localhost:3000` and automatically proxy API requests to your FastAPI backend.*

---

## 🎮 Usage

1. Open `http://localhost:3000` in your browser.
2. Select your preferred AI Voice Model from the dropdown (e.g., *Journey Female*, *British Male*).
3. Click **"Start Live"** to initiate the match simulation.
4. Watch as the feed updates with live ball-by-ball events, and listen as Vertex AI reads the commentary aloud!

---

## 🤝 Contributing

Contributions, issues, and feature requests are welcome! Feel free to check the [issues page](#) if you want to contribute.

## 📝 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.
