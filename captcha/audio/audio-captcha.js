let captchaCode = '';
let audioContext = null;
let isPlaying = false;

// Generate random 6-digit code
function generateCaptcha() {
  captchaCode = Math.floor(100000 + Math.random() * 900000).toString();
  
  // Clear input and status
  document.getElementById('audioInput').value = '';
  setStatus('', '');
  
  console.log('Generated code:', captchaCode); // For testing
}

// Play audio using Web Speech API
function playAudio() {
  if (isPlaying) return;
  
  if (!captchaCode) {
    generateCaptcha();
  }
  
  // Check if browser supports Speech Synthesis
  if (!('speechSynthesis' in window)) {
    setStatus('Audio CAPTCHA not supported in this browser.', 'error');
    return;
  }
  
  const playBtn = document.getElementById('playBtn');
  playBtn.classList.add('playing');
  playBtn.querySelector('span:last-child').textContent = 'Playing...';
  isPlaying = true;
  
  // Convert code to spaced-out speech
  const textToSpeak = captchaCode.split('').join(' ');
  
  const utterance = new SpeechSynthesisUtterance(textToSpeak);
  utterance.rate = 0.8;  // Slower speech
  utterance.pitch = 1.0;
  utterance.volume = 1.0;
  utterance.lang = 'en-US';
  
  // Reset button when done
  utterance.onend = () => {
    playBtn.classList.remove('playing');
    playBtn.querySelector('span:last-child').textContent = 'Play Audio';
    isPlaying = false;
  };
  
  utterance.onerror = () => {
    playBtn.classList.remove('playing');
    playBtn.querySelector('span:last-child').textContent = 'Play Audio';
    isPlaying = false;
    setStatus('Error playing audio. Please try again.', 'error');
  };
  
  // Cancel any ongoing speech and play
  window.speechSynthesis.cancel();
  window.speechSynthesis.speak(utterance);
}

// Verify user input
function verifyCaptcha() {
  const input = document.getElementById('audioInput').value.trim();
  
  if (!input) {
    setStatus('Please enter the numbers you heard.', 'error');
    return;
  }
  
  if (input === captchaCode) {
    setStatus('✓ Verified successfully!', 'success');
  } else {
    setStatus('✗ Incorrect. Please try again.', 'error');
    generateCaptcha();
  }
}

// Set status message
function setStatus(msg, type) {
  const el = document.getElementById('status');
  el.textContent = msg;
  el.className = 'status ' + (msg ? type : 'hidden');
}

// Allow Enter key to verify
document.addEventListener('DOMContentLoaded', () => {
  document.getElementById('audioInput').addEventListener('keydown', e => {
    if (e.key === 'Enter') verifyCaptcha();
  });
  
  // Generate initial code
  generateCaptcha();
});