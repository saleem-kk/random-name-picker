// script.js - Random Name Selector logic
// Author: [Your Name]
// Description: Handles random selection, shuffle animation, UI updates, and confetti

// DOM Elements
const namesInput = document.getElementById('namesInput');
const selectBtn = document.getElementById('selectBtn');
const resetBtn = document.getElementById('resetBtn');
const resultArea = document.getElementById('resultArea');
const resultModal = document.getElementById('resultModal');
const closeModalBtn = document.getElementById('closeModalBtn');
const loaderBox = document.getElementById('loaderBox');
const confettiCanvas = document.getElementById('confettiCanvas');

let shuffleInterval = null;
let namesList = [];

// Utility: Parse names from textarea, remove empty lines and trim whitespace
function getNames() {
  return namesInput.value
    .split('\n')
    .map(name => name.trim())
    .filter(name => name.length > 0);
}

// Utility: Show result with animation
function showResult(name) {
  loaderBox.style.display = 'none';
  resultArea.textContent = name;
  resultModal.style.display = 'flex';
  setTimeout(() => {
    resultModal.style.pointerEvents = 'auto';
  }, 10);
  // Animate result
  resultArea.classList.remove('show');
  void resultArea.offsetWidth;
  resultArea.classList.add('show');
}

// Utility: Hide result
function hideResult() {
  resultArea.classList.remove('show');
  resultModal.style.display = 'none';
  resultModal.style.pointerEvents = 'none';
  loaderBox.style.display = 'none';
}
// Modal close logic
if (closeModalBtn && resultModal) {
  closeModalBtn.addEventListener('click', hideResult);
  resultModal.addEventListener('click', (e) => {
    if (e.target === resultModal || e.target.classList.contains('modal-backdrop')) {
      hideResult();
    }
  });
  document.addEventListener('keydown', (e) => {
    if (resultModal.style.display === 'flex' && (e.key === 'Escape' || e.key === 'Esc')) {
      hideResult();
    }
  });
}

// Shuffle animation: rapidly cycle through names
function startShuffle(names, duration = 1500) {
  // resultBox is removed; only control loaderBox
  loaderBox.style.display = 'flex';
  let idx = 0;
  const showCount = Math.min(5, names.length); // Show up to 5 names at once
  shuffleInterval = setInterval(() => {
    loaderBox.innerHTML = '';
    for (let i = 0; i < showCount; i++) {
      const nameIdx = (idx + i) % names.length;
      const span = document.createElement('span');
      span.textContent = names[nameIdx];
      loaderBox.appendChild(span);
    }
    idx++;
  }, 60);
  setTimeout(() => {
    clearInterval(shuffleInterval);
    shuffleInterval = null;
    loaderBox.style.display = 'none';
  }, duration);
}

// Confetti effect (simple canvas confetti)
function launchConfetti() {
  const ctx = confettiCanvas.getContext('2d');
  confettiCanvas.width = window.innerWidth;
  confettiCanvas.height = window.innerHeight;
  confettiCanvas.style.display = 'block';
  const confettiCount = 120;
  const confetti = [];
  const colors = ['#6366f1', '#10b981', '#f59e42', '#f43f5e', '#fbbf24', '#3b82f6'];
  for (let i = 0; i < confettiCount; i++) {
    confetti.push({
      x: Math.random() * confettiCanvas.width,
      y: Math.random() * -confettiCanvas.height,
      r: 6 + Math.random() * 6,
      d: 2 + Math.random() * 2,
      color: colors[Math.floor(Math.random() * colors.length)],
      tilt: Math.random() * 10 - 5,
      tiltAngle: 0,
      tiltAngleInc: (Math.random() * 0.07) + 0.05
    });
  }
  let frame = 0;
  function drawConfetti() {
    ctx.clearRect(0, 0, confettiCanvas.width, confettiCanvas.height);
    for (let c of confetti) {
      ctx.beginPath();
      ctx.ellipse(c.x, c.y, c.r, c.r / 2, c.tilt, 0, 2 * Math.PI);
      ctx.fillStyle = c.color;
      ctx.fill();
    }
    updateConfetti();
    frame++;
    if (frame < 60) {
      requestAnimationFrame(drawConfetti);
    } else {
      confettiCanvas.style.display = 'none';
    }
  }
  function updateConfetti() {
    for (let c of confetti) {
      c.y += c.d;
      c.tilt += c.tiltAngleInc;
      if (c.y > confettiCanvas.height) {
        c.y = Math.random() * -20;
        c.x = Math.random() * confettiCanvas.width;
      }
    }
  }
  drawConfetti();
}

// Main selection logic
selectBtn.addEventListener('click', () => {
  hideResult();
  namesList = getNames();
  if (namesList.length === 0) {
    resultBox.style.display = 'flex';
    loaderBox.style.display = 'none';
    resultArea.textContent = 'Please enter at least one name.';
    resultArea.style.color = '#f43f5e';
    resultArea.classList.add('show');
    return;
  }
  resultArea.style.color = '#10b981';
  selectBtn.disabled = true;
  resetBtn.style.display = 'none';
  // Shuffle animation
  startShuffle(namesList);
  setTimeout(() => {
    // Pick random name
    const winner = namesList[Math.floor(Math.random() * namesList.length)];
    showResult(winner);
    selectBtn.disabled = false;
    resetBtn.style.display = 'inline-block';
    launchConfetti();
  }, 1500);
});

// Reset logic
resetBtn.addEventListener('click', () => {
  namesInput.value = '';
  hideResult();
  resultArea.textContent = '';
  resetBtn.style.display = 'none';
  selectBtn.disabled = false;
  namesInput.focus();
});

// Optional: Hide result if textarea changes
namesInput.addEventListener('input', () => {
  hideResult();
  resultArea.textContent = '';
  resetBtn.style.display = 'none';
});

// Responsive confetti canvas
window.addEventListener('resize', () => {
  confettiCanvas.width = window.innerWidth;
  confettiCanvas.height = window.innerHeight;
});
