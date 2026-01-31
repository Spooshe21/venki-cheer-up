let femaleVoice = null;

// Load voices properly (important)
function loadVoices() {
    const voices = speechSynthesis.getVoices();

    // Try to find a female voice
    femaleVoice = voices.find(voice =>
        voice.name.toLowerCase().includes("female") ||
        voice.name.toLowerCase().includes("woman") ||
        voice.name.toLowerCase().includes("zira") ||     // Windows female
        voice.name.toLowerCase().includes("samantha") || // macOS female
        voice.name.toLowerCase().includes("google")      // Chrome female often
    );

    // Fallback: pick any English voice
    if (!femaleVoice) {
        femaleVoice = voices.find(v => v.lang.startsWith("en"));
    }
}

// Some browsers load voices async
speechSynthesis.onvoiceschanged = loadVoices;
loadVoices();

function playSound() {
    const msg = new SpeechSynthesisUtterance(
        "I love you Venki. Cheer up. I am always with you."
    );

    msg.voice = femaleVoice;
    msg.pitch = 1.4;   // higher pitch → feminine
    msg.rate = 0.9;    // softer pace
    msg.volume = 1;

    speechSynthesis.speak(msg);
}
