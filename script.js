// World Capital Quiz - Game Logic
// Static version for GitHub Pages

// Game state
let score = 0;
let lives = 3;
let streak = 0;
let highestStreak = 0;
let currentQuestion = null;
let hintUsed = false;
let usedQuestions = new Set();
let gameOver = false;

// DOM Elements
const scoreDisplay = document.getElementById('scoreDisplay');
const livesDisplay = document.getElementById('livesDisplay');
const currentStreakDisplay = document.getElementById('currentStreakDisplay');
const bestStreakDisplay = document.getElementById('bestStreakDisplay');
const countryName = document.getElementById('countryName');
const userInput = document.getElementById('userInput');
const hintDisplay = document.getElementById('hintDisplay');
const hintText = document.getElementById('hintText');
const hintButton = document.getElementById('hintButton');
const skipButton = document.getElementById('skipButton');
const submitButton = document.getElementById('submitButton');
const quizForm = document.getElementById('quizForm');
const gameOverScreen = document.getElementById('gameOverScreen');
const finalScore = document.getElementById('finalScore');
const finalBestStreak = document.getElementById('finalBestStreak');
const restartButton = document.getElementById('restartButton');
const skippedMessage = document.getElementById('skippedMessage');
const streakIndicator = document.getElementById('streakIndicator');
const streakCount = document.getElementById('streakCount');

// Initialize the game
function initGame() {
  score = 0;
  lives = 3;
  streak = 0;
  hintUsed = false;
  gameOver = false;
  usedQuestions.clear();
  
  updateDisplays();
  hideGameOver();
  hideSkippedMessage();
  nextQuestion();
  createBackgroundElements();
  
  // Auto-focus input
  setTimeout(() => userInput.focus(), 100);
}

// Update all displays
function updateDisplays() {
  scoreDisplay.textContent = score;
  livesDisplay.textContent = `${lives}/3`;
  currentStreakDisplay.textContent = streak;
  bestStreakDisplay.textContent = highestStreak;
  
  // Update lives display
  for (let i = 0; i < 3; i++) {
    const life = document.getElementById(`life${i}`);
    if (life) {
      if (i >= lives) {
        life.classList.add('lost');
      } else {
        life.classList.remove('lost');
      }
    }
  }
  
  // Update streak indicator
  if (streak > 2) {
    streakIndicator.style.display = 'flex';
    streakCount.textContent = `${streak} STREAK`;
    streakIndicator.style.animation = 'pulse 1s infinite alternate';
  } else {
    streakIndicator.style.display = 'none';
  }
}

// Get next random question
function nextQuestion() {
  // Filter out used questions
  const availableQuestions = quizData.filter(q => !usedQuestions.has(q.id));
  
  if (availableQuestions.length === 0) {
    // Reset used questions if all have been used
    usedQuestions.clear();
    currentQuestion = quizData[Math.floor(Math.random() * quizData.length)];
  } else {
    currentQuestion = availableQuestions[Math.floor(Math.random() * availableQuestions.length)];
  }
  
  if (currentQuestion.id) {
    usedQuestions.add(currentQuestion.id);
  }
  
  // Reset hint state
  hintUsed = false;
  hintDisplay.style.display = 'none';
  hintButton.disabled = false;
  hintButton.innerHTML = '<i class="fas fa-lightbulb"></i> GET HINT';
  
  // Update country name with typing effect
  typeCountryName(currentQuestion.country);
  
  // Clear input
  userInput.value = '';
  userInput.style.borderColor = 'rgba(255, 255, 255, 0.1)';
  userInput.style.boxShadow = 'none';
  
  // Enable submit button
  submitButton.disabled = false;
  submitButton.innerHTML = '<i class="fas fa-paper-plane"></i> SUBMIT ANSWER';
}

// Typewriter effect for country name
function typeCountryName(text) {
  countryName.textContent = '';
  let i = 0;
  
  const typeWriter = () => {
    if (i < text.length) {
      countryName.textContent += text.charAt(i);
      i++;
      setTimeout(typeWriter, 50);
    }
  };
  
  // Start typing after a short delay
  setTimeout(typeWriter, 100);
}

// Handle answer submission
function handleSubmit(e) {
  e.preventDefault();
  
  const answer = userInput.value.trim();
  if (!answer) {
    // Show error for empty input
    userInput.style.borderColor = '#ff416c';
    userInput.style.boxShadow = '0 0 30px rgba(255, 65, 108, 0.3)';
    
    setTimeout(() => {
      userInput.style.borderColor = 'rgba(255, 255, 255, 0.1)';
      userInput.style.boxShadow = 'none';
    }, 1000);
    return;
  }
  
  // Disable submit button during processing
  submitButton.disabled = true;
  submitButton.innerHTML = '<i class="fas fa-spinner fa-spin"></i> CHECKING...';
  
  // Check answer (case-insensitive)
  const isCorrect = currentQuestion.capital.toLowerCase() === answer.toLowerCase();
  
  // Show feedback
  showFeedback(isCorrect);
  
  if (isCorrect) {
    // Correct answer
    score++;
    streak++;
    if (streak > highestStreak) {
      highestStreak = streak;
    }
    
    // Add confetti effect
    createConfetti();
    
    // Update score with animation
    scoreDisplay.style.transform = 'scale(1.2)';
    scoreDisplay.style.color = '#00ff88';
    setTimeout(() => {
      scoreDisplay.style.transform = 'scale(1)';
      scoreDisplay.style.color = 'white';
    }, 500);
  } else {
    // Wrong answer
    lives--;
    streak = 0;
    
    // Animate lost life
    for (let i = lives; i < 3; i++) {
      const life = document.getElementById(`life${i}`);
      if (life) {
        life.style.animation = 'none';
        life.style.transform = 'scale(1.5)';
        life.style.opacity = '0.5';
        
        setTimeout(() => {
          life.style.transform = 'scale(1)';
        }, 300);
      }
    }
    
    // Check if game over
    if (lives <= 0) {
      gameOver = true;
      showGameOver();
      return;
    }
  }
  
  // Update displays
  updateDisplays();
  
  // Load next question after delay
  setTimeout(() => {
    nextQuestion();
    userInput.focus();
  }, 1500);
}

// Handle hint request
function handleHint() {
  if (hintUsed || !currentQuestion || !currentQuestion.capital) return;
  
  hintUsed = true;
  hintButton.disabled = true;
  hintButton.innerHTML = '<i class="fas fa-spinner fa-spin"></i> GETTING HINT...';
  
  // Calculate hint (show first half of capital)
  const capital = currentQuestion.capital;
  const hintLength = Math.ceil(capital.length / 2);
  const hint = capital.substring(0, hintLength) + '_'.repeat(capital.length - hintLength);
  
  // Show hint after short delay
  setTimeout(() => {
    hintText.textContent = hint;
    hintDisplay.style.display = 'block';
    hintButton.innerHTML = '<i class="fas fa-lightbulb"></i> HINT USED';
    hintButton.style.opacity = '0.5';
  }, 500);
}

// Handle skip question
function handleSkip() {
  if (confirm('Skip this question? You will lose 1 life.')) {
    lives--;
    streak = 0;
    
    // Show skipped message
    showSkippedMessage();
    
    // Check if game over
    if (lives <= 0) {
      gameOver = true;
      showGameOver();
      return;
    }
    
    updateDisplays();
    
    // Load next question after delay
    setTimeout(() => {
      hideSkippedMessage();
      nextQuestion();
      userInput.focus();
    }, 1500);
  }
}

// Show game over screen
function showGameOver() {
  finalScore.textContent = score;
  finalBestStreak.textContent = highestStreak;
  gameOverScreen.style.display = 'block';
  
  // Create explosion effect
  setTimeout(() => {
    for (let i = 0; i < 30; i++) {
      createExplosionParticle();
    }
  }, 500);
}

// Hide game over screen
function hideGameOver() {
  gameOverScreen.style.display = 'none';
}

// Show skipped message
function showSkippedMessage() {
  skippedMessage.style.display = 'block';
}

// Hide skipped message
function hideSkippedMessage() {
  skippedMessage.style.display = 'none';
}

// Create animated background elements
function createBackgroundElements() {
  const bgElements = document.getElementById('bgElements');
  bgElements.innerHTML = ''; // Clear existing elements
  
  const colors = ['#00dbde', '#fc00ff', '#0093e9', '#8a2be2', '#ff416c'];
  
  for (let i = 0; i < 20; i++) {
    const element = document.createElement('div');
    element.className = 'bg-element';
    
    const size = Math.random() * 100 + 50;
    const color = colors[Math.floor(Math.random() * colors.length)];
    
    element.style.width = `${size}px`;
    element.style.height = `${size}px`;
    element.style.left = `${Math.random() * 100}%`;
    element.style.top = `${Math.random() * 100}%`;
    element.style.background = `radial-gradient(circle, ${color}20 0%, ${color}00 70%)`;
    element.style.animationDuration = `${Math.random() * 30 + 20}s`;
    element.style.animationDelay = `${Math.random() * 5}s`;
    
    bgElements.appendChild(element);
  }
}

// Show feedback animation
function showFeedback(isCorrect) {
  const feedback = document.createElement('div');
  feedback.className = `feedback ${isCorrect ? 'correct-feedback' : 'wrong-feedback'}`;
  feedback.innerHTML = isCorrect ? '✓' : '✗';
  feedback.id = 'feedback';
  
  document.body.appendChild(feedback);
  
  // Remove after animation
  setTimeout(() => {
    feedback.remove();
  }, 1000);
}

// Create confetti effect
function createConfetti() {
  const colors = ['#00ff88', '#00dbde', '#fc00ff', '#ff9500', '#ff416c'];
  
  for (let i = 0; i < 50; i++) {
    const confetti = document.createElement('div');
    confetti.className = 'confetti';
    
    const color = colors[Math.floor(Math.random() * colors.length)];
    const size = Math.random() * 10 + 5;
    
    confetti.style.width = `${size}px`;
    confetti.style.height = `${size}px`;
    confetti.style.left = `${Math.random() * 100}%`;
    confetti.style.background = color;
    confetti.style.borderRadius = Math.random() > 0.5 ? '50%' : '0';
    
    document.body.appendChild(confetti);
    
    // Animate confetti
    const animation = confetti.animate([
      { 
        transform: `translateY(0) rotate(0deg)`,
        opacity: 1 
      },
      { 
        transform: `translateY(${window.innerHeight}px) rotate(${Math.random() * 360}deg)`,
        opacity: 0 
      }
    ], {
      duration: Math.random() * 2000 + 1000,
      easing: 'cubic-bezier(0.215, 0.610, 0.355, 1)'
    });
    
    // Remove after animation
    animation.onfinish = () => confetti.remove();
  }
}

// Create explosion particle for game over
function createExplosionParticle() {
  const particle = document.createElement('div');
  particle.style.position = 'fixed';
  particle.style.width = '10px';
  particle.style.height = '10px';
  particle.style.background = '#ff416c';
  particle.style.borderRadius = '50%';
  particle.style.left = '50%';
  particle.style.top = '50%';
  particle.style.zIndex = '1000';
  particle.style.pointerEvents = 'none';
  
  document.body.appendChild(particle);
  
  const angle = Math.random() * Math.PI * 2;
  const distance = Math.random() * 200 + 100;
  const duration = Math.random() * 1000 + 500;
  
  particle.animate([
    { 
      transform: 'translate(-50%, -50%) scale(1)',
      opacity: 1 
    },
    { 
      transform: `translate(${Math.cos(angle) * distance - 50}%, ${Math.sin(angle) * distance - 50}%) scale(0)`,
      opacity: 0 
    }
  ], {
    duration: duration,
    easing: 'cubic-bezier(0.215, 0.610, 0.355, 1)'
  }).onfinish = () => particle.remove();
}

// Event Listeners
quizForm.addEventListener('submit', handleSubmit);
hintButton.addEventListener('click', handleHint);
skipButton.addEventListener('click', handleSkip);
restartButton.addEventListener('click', initGame);

// Input effects
userInput.addEventListener('input', function() {
  if (this.value.trim()) {
    this.style.borderColor = '#00dbde';
    this.style.boxShadow = '0 0 20px rgba(0, 219, 222, 0.2)';
  } else {
    this.style.borderColor = 'rgba(255, 255, 255, 0.1)';
    this.style.boxShadow = 'none';
  }
});

// Enter key support
userInput.addEventListener('keypress', function(e) {
  if (e.key === 'Enter') {
    submitButton.click();
  }
});

// Initialize the game when page loads
window.addEventListener('DOMContentLoaded', initGame);
