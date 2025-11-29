class AdditionGame {
    constructor() {
        this.score = 0;
        this.totalQuestions = 0;
        this.responseTimes = [];
        this.maxTime = 5.0;
        this.timeRemaining = this.maxTime;
        this.timerInterval = null;
        this.responseStartTime = 0;
        this.isGameActive = true;
        
        this.initializeElements();
        this.setupEventListeners();
        this.startNewGame();
    }
    
    initializeElements() {
        this.scoreElement = document.getElementById('score');
        this.totalQuestionsElement = document.getElementById('totalQuestions');
        this.avgTimeElement = document.getElementById('avgTime');
        this.questionElement = document.getElementById('question');
        this.timerElement = document.getElementById('timer');
        this.timerProgressElement = document.getElementById('timerProgress');
        this.answerInput = document.getElementById('answerInput');
        this.feedbackElement = document.getElementById('feedback');
        this.submitBtn = document.getElementById('submitBtn');
        this.clearBtn = document.getElementById('clearBtn');
        this.newGameBtn = document.getElementById('newGameBtn');
    }
    
    setupEventListeners() {
        // Input handling
        this.answerInput.addEventListener('input', (e) => {
            e.target.value = e.target.value.replace(/[^0-9]/g, '');
            if (e.target.value.length > 2) {
                e.target.value = e.target.value.slice(0, 2);
            }
        });
        
        this.answerInput.addEventListener('keydown', (e) => {
            if (e.key === 'Enter') {
                this.submitAnswer();
            } else if (e.key === 'Delete' || e.key === 'Backspace') {
                setTimeout(() => this.clearAnswer(), 0);
            }
        });
        
        // Button events
        this.submitBtn.addEventListener('click', () => this.submitAnswer());
        this.clearBtn.addEventListener('click', () => this.clearAnswer());
        this.newGameBtn.addEventListener('click', () => this.startNewGame());
        
        // Focus on input when clicking anywhere
        document.addEventListener('click', () => {
            if (this.isGameActive) {
                this.answerInput.focus();
            }
        });
    }
    
    startNewGame() {
        this.score = 0;
        this.totalQuestions = 0;
        this.responseTimes = [];
        this.updateStats();
        this.generateQuestion();
        this.isGameActive = true;
        this.answerInput.disabled = false;
        this.clearFeedback();
        this.answerInput.focus();
    }
    
    generateQuestion() {
        this.num1 = Math.floor(Math.random() * 10);
        this.num2 = Math.floor(Math.random() * 10);
        this.correctAnswer = this.num1 + this.num2;
        
        this.questionElement.textContent = `What is ${this.num1} + ${this.num2}?`;
        this.clearAnswer();
        this.startTimer();
    }
    
    startTimer() {
        // Clear existing timer
        if (this.timerInterval) {
            clearInterval(this.timerInterval);
        }
        
        this.timeRemaining = this.maxTime;
        this.responseStartTime = Date.now();
        this.updateTimerDisplay();
        
        this.timerInterval = setInterval(() => {
            this.timeRemaining -= 0.1;
            this.updateTimerDisplay();
            
            if (this.timeRemaining <= 0) {
                this.timeUp();
            }
        }, 100);
    }
    
    updateTimerDisplay() {
        const timerColor = this.getTimerColor();
        const progressPercent = (this.timeRemaining / this.maxTime) * 100;
        
        this.timerElement.textContent = `Time: ${Math.max(0, this.timeRemaining).toFixed(1)}s`;
        this.timerElement.style.color = timerColor;
        this.timerProgressElement.style.width = `${progressPercent}%`;
        this.timerProgressElement.style.background = timerColor;
    }
    
    getTimerColor() {
        if (this.timeRemaining > 3) return '#4CAF50';
        if (this.timeRemaining > 1) return '#ff9800';
        return '#f44336';
    }
    
    submitAnswer() {
        if (!this.isGameActive || !this.answerInput.value) return;
        
        const userAnswer = parseInt(this.answerInput.value);
        const responseTime = (Date.now() - this.responseStartTime) / 1000;
        
        this.responseTimes.push(responseTime);
        
        if (userAnswer === this.correctAnswer) {
            this.score++;
            this.showFeedback(`Correct! +1 point (Time: ${responseTime.toFixed(2)}s)`, '#4CAF50');
        } else {
            this.showFeedback(`Wrong! ${this.num1} + ${this.num2} = ${this.correctAnswer} (Time: ${responseTime.toFixed(2)}s)`, '#f44336');
        }
        
        this.totalQuestions++;
        this.updateStats();
        this.nextQuestion();
    }
    
    timeUp() {
        clearInterval(this.timerInterval);
        this.showFeedback(`Time's up! ${this.num1} + ${this.num2} = ${this.correctAnswer}`, '#f44336');
        this.responseTimes.push(this.maxTime);
        this.totalQuestions++;
        this.updateStats();
        this.nextQuestion();
    }
    
    nextQuestion() {
        this.isGameActive = false;
        this.answerInput.disabled = true;
        
        setTimeout(() => {
            if (this.isGameActive) return;
            this.isGameActive = true;
            this.answerInput.disabled = false;
            this.generateQuestion();
            this.clearFeedback();
        }, 2000);
    }
    
    clearAnswer() {
        this.answerInput.value = '';
        this.answerInput.focus();
    }
    
    clearFeedback() {
        this.feedbackElement.textContent = '';
        this.feedbackElement.style.color = '';
    }
    
    showFeedback(message, color) {
        this.feedbackElement.textContent = message;
        this.feedbackElement.style.color = color;
    }
    
    updateStats() {
        this.scoreElement.textContent = this.score;
        this.totalQuestionsElement.textContent = this.totalQuestions;
        
        if (this.responseTimes.length > 0) {
            const avgTime = this.responseTimes.reduce((a, b) => a + b, 0) / this.responseTimes.length;
            this.avgTimeElement.textContent = avgTime.toFixed(2);
        }
    }
}

// Initialize the game when the page loads
document.addEventListener('DOMContentLoaded', () => {
    new AdditionGame();
});