// Simulated AI Emotion + Focus Detection
const emotions = ["Happy", "Neutral", "Sad", "Excited", "Bored"];
const focusLevels = [20, 40, 60, 80, 100];
const attentionStates = [
  "Highly Engaged",
  "Moderate Focus",
  "Slightly Distracted",
  "Low Concentration",
];

let avgFocus = 0;
let positiveEmotionCount = 0;
let totalChecks = 0;

const emotionStatus = document.getElementById("emotionStatus");
const focusStatus = document.getElementById("focusStatus");
const avgFocusDisplay = document.getElementById("avgFocus");
const positiveEmotionDisplay = document.getElementById("positiveEmotion");
const attentionStateDisplay = document.getElementById("attentionState");
const emotionDot = document.getElementById("emotionDot");
const focusDot = document.getElementById("focusDot");

// Access user camera
navigator.mediaDevices
  .getUserMedia({ video: true })
  .then((stream) => {
    document.getElementById("cameraFeed").srcObject = stream;
  })
  .catch((err) => {
    alert("Camera access denied! " + err);
  });

// Generate random AI-like data every 3 seconds
setInterval(() => {
  const emotion = emotions[Math.floor(Math.random() * emotions.length)];
  const focus = focusLevels[Math.floor(Math.random() * focusLevels.length)];
  const attention =
    attentionStates[Math.floor(Math.random() * attentionStates.length)];

  emotionStatus.innerText = "Emotion: " + emotion;
  focusStatus.innerText = "Focus: " + focus + "%";
  attentionStateDisplay.innerText = attention;

  totalChecks++;
  avgFocus = (avgFocus * (totalChecks - 1) + focus) / totalChecks;
  if (emotion === "Happy" || emotion === "Excited") positiveEmotionCount++;

  avgFocusDisplay.innerText = avgFocus.toFixed(1) + "%";
  positiveEmotionDisplay.innerText =
    ((positiveEmotionCount / totalChecks) * 100).toFixed(1) + "%";

  // Dot color indicators
  emotionDot.style.backgroundColor =
    emotion === "Sad" || emotion === "Bored" ? "#ff3b6b" : "#00ffea";
  focusDot.style.backgroundColor = focus < 50 ? "#ffae00" : "#00ff88";
}, 3000);
