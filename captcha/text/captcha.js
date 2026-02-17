const CHARS = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
let captchaText = '';

function randomBetween(min, max) {
  return Math.random() * (max - min) + min;
}

function generateCaptcha() {
  const canvas = document.getElementById('captchaCanvas');
  const ctx = canvas.getContext('2d');
  const W = canvas.width, H = canvas.height;

  // Generate random 6-char code
  captchaText = Array.from({ length: 6 }, () =>
    CHARS[Math.floor(Math.random() * CHARS.length)]
  ).join('');

  // Background
  ctx.clearRect(0, 0, W, H);
  ctx.fillStyle = '#111111';
  ctx.fillRect(0, 0, W, H);

  // Noise dots
  for (let i = 0; i < 80; i++) {
    ctx.beginPath();
    ctx.arc(randomBetween(0, W), randomBetween(0, H), randomBetween(0.5, 2), 0, Math.PI * 2);
    ctx.fillStyle = `rgba(${Math.floor(randomBetween(100, 220))},${Math.floor(randomBetween(100, 220))},${Math.floor(randomBetween(100, 220))},${randomBetween(0.3, 0.7)})`;
    ctx.fill();
  }

  // Interference lines
  for (let i = 0; i < 4; i++) {
    ctx.beginPath();
    ctx.moveTo(randomBetween(0, W * 0.3), randomBetween(0, H));
    ctx.bezierCurveTo(
      randomBetween(W * 0.2, W * 0.5), randomBetween(0, H),
      randomBetween(W * 0.5, W * 0.8), randomBetween(0, H),
      randomBetween(W * 0.7, W), randomBetween(0, H)
    );
    ctx.strokeStyle = `rgba(${Math.floor(randomBetween(100, 255))},${Math.floor(randomBetween(100, 255))},${Math.floor(randomBetween(100, 255))},0.25)`;
    ctx.lineWidth = randomBetween(1, 2);
    ctx.stroke();
  }

  // Draw each character with distortion
  const colors = ['#e8ff47', '#47ffb2', '#ff9f47', '#ff47b2', '#47b2ff', '#ffffff'];
  const startX = 32;
  const spacing = 48;

  captchaText.split('').forEach((char, i) => {
    ctx.save();
    const x = startX + i * spacing;
    const y = H / 2 + randomBetween(-6, 6);

    ctx.translate(x, y);
    ctx.rotate(randomBetween(-0.3, 0.3));

    ctx.font = `bold ${Math.floor(randomBetween(28, 36))}px JetBrains Mono, monospace`;
    ctx.fillStyle = colors[i % colors.length];
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';

    // Slight skew
    ctx.transform(1, randomBetween(-0.15, 0.15), randomBetween(-0.1, 0.1), 1, 0, 0);
    ctx.fillText(char, 0, 0);
    ctx.restore();
  });

  // Clear input & status on refresh
  document.getElementById('captchaInput').value = '';
  setStatus('', '');
}

function setStatus(msg, type) {
  const el = document.getElementById('status');
  el.textContent = msg;
  el.className = 'status ' + (msg ? type : 'hidden');
}

function verifyCaptcha() {
  const input = document.getElementById('captchaInput').value.trim().toUpperCase();

  if (!input) {
    setStatus('Please enter the CAPTCHA text.', 'error');
    return;
  }

  if (input === captchaText) {
    setStatus('✓ Verified successfully!', 'success');
  } else {
    setStatus('✗ Incorrect. Try again.', 'error');
    generateCaptcha();
  }
}

// Allow Enter key to submit
document.getElementById('captchaInput').addEventListener('keydown', e => {
  if (e.key === 'Enter') verifyCaptcha();
});

// Init
generateCaptcha();