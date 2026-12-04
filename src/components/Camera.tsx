import { useEffect, useRef, useState } from "react";
import {
  HandLandmarker,
  FilesetResolver,
  type HandLandmarkerResult,
} from "@mediapipe/tasks-vision";

interface CameraProps {
  onLandmarks?: (result: HandLandmarkerResult) => void;
}

function Camera({ onLandmarks }: CameraProps) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);

  const [cameraStarted, setCameraStarted] = useState(false);
  const [handDetected, setHandDetected] = useState(false);
  const [modelReady, setModelReady] = useState(false);

  const streamRef = useRef<MediaStream | null>(null);
  const handLandmarkerRef = useRef<HandLandmarker | null>(null);
  const animationFrameRef = useRef<number | null>(null);
  const lastVideoTimeRef = useRef(-1);

  // Load the MediaPipe model once when the component mounts
  useEffect(() => {
    const loadModel = async () => {
      const vision = await FilesetResolver.forVisionTasks(
        "https://cdn.jsdelivr.net/npm/@mediapipe/tasks-vision@0.10.35/wasm"
      );

      handLandmarkerRef.current = await HandLandmarker.createFromOptions(vision, {
        baseOptions: {
          modelAssetPath:
            "https://storage.googleapis.com/mediapipe-models/hand_landmarker/hand_landmarker/float16/1/hand_landmarker.task",
          delegate: "GPU",
        },
        runningMode: "VIDEO",
        numHands: 1,
      });

      setModelReady(true);
    };

    loadModel();

    return () => {
      handLandmarkerRef.current?.close();
    };
  }, []);

  const startCamera = async () => {
    try {
      const stream = await navigator.mediaDevices.getUserMedia({
        video: true,
      });

      streamRef.current = stream;

      if (videoRef.current) {
        videoRef.current.srcObject = stream;
        await videoRef.current.play();
      }

      setCameraStarted(true);
    } catch (err) {
      alert("Camera permission denied.");
    }
  };

  const stopCamera = () => {
    streamRef.current?.getTracks().forEach(track => track.stop());

    if (videoRef.current) {
      videoRef.current.srcObject = null;
    }

    if (animationFrameRef.current) {
      cancelAnimationFrame(animationFrameRef.current);
    }

    setCameraStarted(false);
    setHandDetected(false);
  };

  // Detection loop: runs every frame once camera + model are ready
  useEffect(() => {
    if (!cameraStarted || !modelReady) return;

    const detect = () => {
      const video = videoRef.current;
      const canvas = canvasRef.current;
      const handLandmarker = handLandmarkerRef.current;

      if (video && canvas && handLandmarker && video.currentTime !== lastVideoTimeRef.current) {
        lastVideoTimeRef.current = video.currentTime;

        const result = handLandmarker.detectForVideo(video, performance.now());

        const found = result.landmarks.length > 0;
        setHandDetected(found);

        // Draw landmarks on the canvas
        const ctx = canvas.getContext("2d");
        if (ctx) {
          canvas.width = video.videoWidth;
          canvas.height = video.videoHeight;
          ctx.clearRect(0, 0, canvas.width, canvas.height);

          if (found) {
            for (const hand of result.landmarks) {
              for (const point of hand) {
                ctx.beginPath();
                ctx.arc(
                  point.x * canvas.width,
                  point.y * canvas.height,
                  4,
                  0,
                  2 * Math.PI
                );
                ctx.fillStyle = "#00ff00";
                ctx.fill();
              }
            }
          }
        }

        // Pass the raw result up to the parent (App.tsx) for sign classification later
        onLandmarks?.(result);
      }

      animationFrameRef.current = requestAnimationFrame(detect);
    };

    animationFrameRef.current = requestAnimationFrame(detect);

    return () => {
      if (animationFrameRef.current) {
        cancelAnimationFrame(animationFrameRef.current);
      }
    };
  }, [cameraStarted, modelReady, onLandmarks]);

  return (
    <div className="camera-section">

      <div className="camera-title">
        <h2>📷 Live Camera</h2>

        <span className={cameraStarted ? "camera-status active" : "camera-status"}>
          {cameraStarted ? "● Camera Active" : "● Camera Off"}
        </span>
      </div>

      <div className="camera-container">

        {!cameraStarted && (
          <button
            className="primary-button"
            onClick={startCamera}
            disabled={!modelReady}
          >
            {modelReady ? "📷 Start Camera" : "⏳ Loading model..."}
          </button>
        )}

        <video
          ref={videoRef}
          autoPlay
          playsInline
          muted
          className={cameraStarted ? "camera-video visible" : "camera-video"}
        />

        <canvas
          ref={canvasRef}
          className="drawing-canvas"
        />

      </div>

      {handDetected && (
        <div className="hand-status">
          ✋ Hand detected!
        </div>
      )}

      {cameraStarted && (
        <button
          className="stop-camera-button"
          onClick={stopCamera}
        >
          ⏹ Stop Camera
        </button>
      )}

    </div>
  );
}

export default Camera;