// --- 1. Inisialisasi Animasi AOS (Animate On Scroll) ---
// Ini membuat elemen muncul dengan efek saat discroll.
AOS.init({
    duration: 1000, // Durasi animasi 1 detik
    once: true,     // Animasi hanya terjadi sekali saat pertama kali dilihat
    offset: 100     // Memicu animasi sedikit sebelum elemen mencapai viewport
});


// --- 2. Logika untuk Tab Konten (Bagian Isi) ---
function openTab(evt, tabName) {
    // Ambil semua elemen dengan class "tab-pane" dan sembunyikan
    let tabContent = document.getElementsByClassName("tab-pane");
    for (let i = 0; i < tabContent.length; i++) {
        tabContent[i].style.display = "none";
        tabContent[i].classList.remove("active");
    }

    // Ambil semua tombol tab dan hapus class "active" agar warnanya kembali normal
    let tabLinks = document.getElementsByClassName("tab-btn");
    for (let i = 0; i < tabLinks.length; i++) {
        tabLinks[i].className = tabLinks[i].className.replace(" active", "");
    }

    // Tampilkan tab yang dipilih saat ini dan tambahkan class "active" ke tombolnya
    document.getElementById(tabName).style.display = "block";
    // Tambahkan sedikit delay agar animasi CSS fade-in berjalan mulus
    setTimeout(() => {
       document.getElementById(tabName).classList.add("active");
    }, 10);
    evt.currentTarget.className += " active";
}


// --- 3. Logika Game Kuis Sederhana ---

// Data Pertanyaan (Format: Soal, Jawaban Benar(true/false))
const questions = [
    { q: "Instagram pertama kali diluncurkan pada tahun 2012.", a: false }, // Jawaban asli: 2010
    { q: "Fitur 'Reels' di Instagram dirancang untuk menyaingi TikTok.", a: true },
    { q: "Konten di Instagram Stories akan hilang permanen setelah 48 jam.", a: false } // Jawaban asli: 24 jam
];

let currentQuestionIndex = 0;
let score = 0;
const questionTextElem = document.getElementById("question-text");
const feedbackTextElem = document.getElementById("feedback-text");
const quizBoxElem = document.getElementById("quiz-box");
const scoreBoxElem = document.getElementById("score-box");
const finalScoreElem = document.getElementById("final-score");

// Fungsi untuk memuat pertanyaan
function loadQuestion() {
    feedbackTextElem.innerHTML = ""; // Reset feedback
    feedbackTextElem.style.color = "inherit";
    
    if (currentQuestionIndex < questions.length) {
        questionTextElem.textContent = questions[currentQuestionIndex].q;
    } else {
        showFinalScore();
    }
}

// Fungsi untuk mengecek jawaban saat tombol diklik
function checkAnswer(userAnswer) {
    let correctAnswer = questions[currentQuestionIndex].a;
    
    if (userAnswer === correctAnswer) {
        score++;
        feedbackTextElem.innerHTML = "🎉 Benar!";
        feedbackTextElem.style.color = "#28a745"; // Hijau
    } else {
        feedbackTextElem.innerHTML = "❌ Salah!";
        feedbackTextElem.style.color = "#dc3545"; // Merah
    }

    currentQuestionIndex++;
    // Pindah ke soal berikutnya setelah jeda 1 detik
    setTimeout(loadQuestion, 1000);
}

// Fungsi untuk menampilkan skor akhir
function showFinalScore() {
    quizBoxElem.style.display = "none";
    scoreBoxElem.style.display = "block";
    finalScoreElem.textContent = score + " / " + questions.length;
}

// Fungsi untuk mengulang game
function restartGame() {
    currentQuestionIndex = 0;
    score = 0;
    quizBoxElem.style.display = "block";
    scoreBoxElem.style.display = "none";
    loadQuestion();
}

// Mulai game saat halaman dimuat
loadQuestion();

// --- Tambahan: Smooth Scroll untuk link internal (jika browser lama tidak mendukung CSS smooth scroll) ---
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        document.querySelector(this.getAttribute('href')).scrollIntoView({
            behavior: 'smooth'
        });
    });
});
