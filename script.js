// ---------------------------
// AccessAssist — Base Script
// ---------------------------

// DOM references
const inputBox = document.getElementById("inputBox");
const outputText = document.getElementById("outputText");
const translationEl = document.getElementById("translation");
const netStatus = document.getElementById("netStatus");

const speakBtn = document.getElementById("speakBtn");
const gestureBtn = document.getElementById("gestureBtn");
const translateBtn = document.getElementById("translateBtn");
const sendBtn = document.getElementById("sendBtn");
const sosBtn = document.getElementById("sosBtn");
const playTTS = document.getElementById("playTTS");
const copyBtn = document.getElementById("copyBtn");
const clearBtn = document.getElementById("clearBtn");

// ---------------------------
// Network status
// ---------------------------
function updateNetwork() {
  netStatus.textContent = navigator.onLine ? "Online" : "Offline";
}
window.addEventListener("online", updateNetwork);
window.addEventListener("offline", updateNetwork);
updateNetwork();

// ---------------------------
// Zoho Cliq SDK
// ---------------------------
let cliqContext = null;

if (typeof ZOHOCliq !== "undefined") {
  ZOHOCliq.onReady(() => {
    ZOHOCliq.getContext()
      .then((ctx) => {
        cliqContext = ctx;
        console.log("Cliq context loaded:", ctx);
      })
      .catch((err) => console.warn("Context error:", err));
  });
} else {
  console.warn("Not running inside Zoho Cliq widget.");
}

// ---------------------------
// Base SEND Handler
// ---------------------------
sendBtn.addEventListener("click", async () => {
  const message = inputBox.value.trim();
  if (!message) return alert("No message to send");

  outputText.textContent = message;

  try {
    if (!cliqContext) {
      alert("Running outside Cliq — cannot send. But message preview updated.");
      return;
    }

    await ZOHOCliq.sendMessage(
      { text: message },
      cliqContext.chat_id
    );

    alert("Message sent to Cliq!");

  } catch (err) {
    console.error("Send error:", err);
    alert("Failed to send message.");
  }
});

// ---------------------------
// Copy
// ---------------------------
copyBtn.addEventListener("click", async () => {
  try {
    await navigator.clipboard.writeText(outputText.textContent);
    alert("Copied!");
  } catch {
    alert("Copy failed");
  }
});

// ---------------------------
// Clear
// ---------------------------
clearBtn.addEventListener("click", () => {
  inputBox.value = "";
  outputText.textContent = "No message yet.";
  translationEl.textContent = "—";
});

// ---------------------------
// Speak (STT placeholder)
// ---------------------------
let recognition = null;

function startSpeech() {
  const SpeechRec = window.SpeechRecognition || window.webkitSpeechRecognition;
  if (!SpeechRec) {
    alert("Speech Recognition not supported");
    return;
  }

  recognition = new SpeechRec();
  recognition.lang = "en-IN";
  recognition.interimResults = false;

  recognition.onresult = (e) => {
    const text = e.results[0][0].transcript;
    inputBox.value = text;
    outputText.textContent = text;
  };

  recognition.onerror = () => alert("STT error");
  recognition.start();
}

speakBtn.addEventListener("click", startSpeech);

// ---------------------------
// Text-to-Speech
// ---------------------------
playTTS.addEventListener("click", () => {
  const msg = outputText.textContent;
  if (!msg) return;

  const u = new SpeechSynthesisUtterance(msg);
  u.lang = "en-US";
  speechSynthesis.speak(u);
});

// ---------------------------
// Gesture (placeholder)
// ---------------------------
gestureBtn.addEventListener("click", () => {
  inputBox.value = "Gesture detected (demo)";
  outputText.textContent = inputBox.value;
});

// ---------------------------
// Translation (placeholder)
// ---------------------------
translateBtn.addEventListener("click", () => {
  const src = inputBox.value.trim();
  if (!src) return alert("Nothing to translate");

  translationEl.textContent = "Tamil (demo): " + src;
});

// ---------------------------
// SOS Basic Handler
// ---------------------------
sosBtn.addEventListener("click", () => {
  alert("SOS clicked — full SOS system will be added later.");
});
