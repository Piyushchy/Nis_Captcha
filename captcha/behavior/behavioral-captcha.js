// ── Tracking state ──────────────────────────────────────────────
const b = {
  mousesMoved:  false,
  keyCount:     0,
  fieldsTouched: new Set(),
  lastKey:      null,
  naturalTyping: false,
  timeLoaded:   Date.now()
};

// ── Track mouse movement ─────────────────────────────────────────
document.addEventListener('mousemove', () => {
  b.mousesMoved = true;
  evaluate();
}, { once: true });

// ── Track keystrokes + typing rhythm ────────────────────────────
document.addEventListener('keydown', () => {
  const now = Date.now();

  if (b.lastKey) {
    const gap = now - b.lastKey;
    // Human typing gaps are usually between 50ms and 800ms
    if (gap > 50 && gap < 800) b.naturalTyping = true;
  }

  b.lastKey = now;
  b.keyCount++;
  evaluate();
});

// ── Track which fields the user touched ─────────────────────────
document.querySelectorAll('input, textarea').forEach(el => {
  el.addEventListener('focus', () => {
    b.fieldsTouched.add(el.id);
    evaluate();
  });
});

// ── Evaluate human signals ───────────────────────────────────────
function evaluate() {
  const dot = document.getElementById('dot');
  const msg = document.getElementById('verifyMsg');
  const btn = document.getElementById('submitBtn');

  const timeSpent     = Date.now() - b.timeLoaded > 2500;
  const enoughTyping  = b.keyCount >= 5;
  const touchedFields = b.fieldsTouched.size >= 2;
  const passed = b.mousesMoved && enoughTyping && touchedFields && b.naturalTyping && timeSpent;

  if (passed) {
    dot.className    = 'dot verified';
    msg.textContent  = 'Verified — looks human';
    btn.disabled     = false;
  } else if (b.keyCount > 0 || b.mousesMoved) {
    dot.className    = 'dot checking';
    msg.textContent  = 'Checking behavior…';
  } else {
    dot.className    = 'dot pending';
    msg.textContent  = 'Watching for human behavior…';
  }
}

// ── Form submit ──────────────────────────────────────────────────
document.getElementById('mainForm').addEventListener('submit', function(e) {
  e.preventDefault();

  // Honeypot check
  if (document.getElementById('hp-field').value) {
    showResult('Bot detected. Submission blocked.', 'error');
    return;
  }

  const name    = document.getElementById('name').value.trim();
  const email   = document.getElementById('email').value.trim();
  const message = document.getElementById('message').value.trim();

  if (!name || !email || !message) {
    showResult('Please fill in all fields.', 'error');
    return;
  }

  showResult('Message sent successfully!', 'success');
  document.getElementById('mainForm').reset();
  document.getElementById('submitBtn').disabled = true;
  document.getElementById('dot').className = 'dot pending';
  document.getElementById('verifyMsg').textContent = 'Watching for human behavior…';
});

// ── Show result message ──────────────────────────────────────────
function showResult(msg, type) {
  const el = document.getElementById('result');
  el.textContent = msg;
  el.className = 'result ' + type;
}