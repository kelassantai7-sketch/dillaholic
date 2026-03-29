document.addEventListener('DOMContentLoaded', function() {
    // Create falling hearts
    createHearts();

    // Show home page
    showPage('home');
});

function showPage(pageId) {
    const pages = document.querySelectorAll('.page');
    pages.forEach(page => page.classList.remove('active'));
    document.getElementById(pageId).classList.add('active');
    
    // Load question untuk Game 2 saat halaman dibuka
    if (pageId === 'game2') {
        loadQuestion();
    }
}

function createHearts() {
    const heartsContainer = document.getElementById('hearts');
    setInterval(() => {
        const heart = document.createElement('div');
        heart.classList.add('heart');
        heart.innerHTML = '❤️';
        heart.style.left = Math.random() * 100 + '%';
        heart.style.animationDuration = (Math.random() * 3 + 2) + 's';
        heartsContainer.appendChild(heart);
        setTimeout(() => {
            heart.remove();
        }, 5000);
    }, 300);
}

let isPlaying = false;
const bgMusic = document.getElementById('bgMusic');

function toggleMusic() {
    if (isPlaying) {
        bgMusic.pause();
        document.getElementById('musicBtn').innerHTML = '🔇';
    } else {
        bgMusic.play();
        document.getElementById('musicBtn').innerHTML = '🎵';
    }
    isPlaying = !isPlaying;
}

// Game 2: Jujur / Tantangan Data
const truthQuestions = [
    "Apa hal yang paling kamu suka dari aku?",
    "Pernah gak kamu kesel tapi dipendem?",
    "Hal yang kamu takut kehilangan dari aku?",
    "Jujur, aku nyebelin gak sih?",
    "Kapan terakhir kamu kangen aku?"
];

const challengeQuestions = [
    "Kirim VN bilang \"aku kangen kamu\"",
    "Kirim foto muka aneh sekarang",
    "Chat \"aku sayang kamu\" tanpa alasan",
    "Kasih pujian random ke aku sekarang",
    "Spill 1 hal yang kamu gak pernah bilang ke aku"
];

let currentQuestion = {};

function loadQuestion() {
    const isChallenge = Math.random() > 0.5;
    const questions = isChallenge ? challengeQuestions : truthQuestions;
    const randomIndex = Math.floor(Math.random() * questions.length);
    
    currentQuestion = {
        category: isChallenge ? 'Tantangan' : 'Jujur',
        question: questions[randomIndex]
    };
    
    document.getElementById('questionCategory').textContent = currentQuestion.category;
    document.getElementById('questionText').textContent = currentQuestion.question;
    document.getElementById('answer').value = '';
}

function submitQuiz1() {
    const answers = {
        q1: 'D',
        q2: 'B',
        q3: 'A',
        q4: 'A'
    };
    let correct = 0;
    let total = 4;
    let userAnswers = {};
    
    for (let q in answers) {
        const selected = document.querySelector(`input[name="${q}"]:checked`);
        if (selected && selected.value === answers[q]) {
            correct++;
        }
        // Ambil teks lengkap dari label
        if (selected) {
            const labelText = selected.parentElement.textContent.trim();
            userAnswers[q] = labelText;
        }
    }
    let message;
    if (correct === total) {
        message = 'goodjoob';
    } else if (correct === 0) {
        message = 'kasian deh lu salah semua';
    } else {
        message = 'aelah gitu aja ada yang salah';
    }
    alert(message);
    // Save to Firebase
    if (window.database) {
        const newScoreRef = window.push(window.ref(window.database, 'game1_scores'));
        window.set(newScoreRef, {
            score: correct + '/' + total,
            answers: userAnswers,
            timestamp: new Date().toISOString()
        });
    }
}

function submitGame2() {
    alert('ini yang tau kamu doang, pasanganmu ga akan tau');
    // Save answer to Firebase
    const answer = document.getElementById('answer').value;
    if (window.database) {
        const newAnswerRef = window.push(window.ref(window.database, 'game2_answers'));
        window.set(newAnswerRef, {
            category: currentQuestion.category,
            question: currentQuestion.question,
            answer: answer,
            timestamp: new Date().toISOString()
        });
    }
}

function submitQuiz3() {
    const answers = {
        q1: 'D',
        q2: 'D',
        q3: 'A',
        q4: 'A',
        q5: 'B'
    };
    let correct = 0;
    let total = 5;
    let userAnswers = {};
    
    for (let q in answers) {
        const selected = document.querySelector(`input[name="${q}"]:checked`);
        if (selected && selected.value === answers[q]) {
            correct++;
        }
        // Ambil teks lengkap dari label
        if (selected) {
            const labelText = selected.parentElement.textContent.trim();
            userAnswers[q] = labelText;
        }
    }
    let message;
    if (correct === total) {
        message = 'goodjoob';
    } else if (correct === 0) {
        message = 'kasian deh lu salah semua';
    } else {
        message = 'aelah gitu aja ada yang salah';
    }
    alert(message);
    // Save to Firebase
    if (window.database) {
        const newScoreRef = window.push(window.ref(window.database, 'game3_scores'));
        window.set(newScoreRef, {
            score: correct + '/' + total,
            answers: userAnswers,
            timestamp: new Date().toISOString()
        });
    }
}