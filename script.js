// script.js
// ================== CONFIG ==================
const birthdayDate = new Date("2026-07-20T00:00:00+07:00").getTime(); // GANTI TANGGAL ULANG TAHUN NISSA DI SINI

const romanticQuotes = [
    { text: "Kamu adalah alasan aku tersenyum setiap pagi.", author: "— Alif" },
    { text: "Di matamu aku menemukan rumah yang paling nyaman.", author: "— Alif" },
    { text: "Setiap detik bersamamu adalah keajaiban.", author: "— Alif" },
    { text: "Cintaku padamu tak pernah berhenti tumbuh.", author: "— Alif" }
];

const reasons = [
    "Kamu selalu ada saat aku butuh",
    "Senyummu bikin dunia terasa lebih cerah",
    "Kamu rumah terbaikku",
    "Cara kamu peduli membuatku jatuh cinta lagi setiap hari",
    "Kamu mengerti aku tanpa banyak kata",
    "Kamu membuatku ingin menjadi versi terbaik diriku"
];

// Typing texts
const typingStrings = [
    "Kamu adalah hadiah terindah yang pernah Tuhan berikan padaku ❤️",
    "Selamat ulang tahun, cinta sejatiku.",
    "Semoga hari ini penuh kebahagiaan seperti yang kamu berikan padaku."
];

// ================== DOM ELEMENTS ==================
let currentSlide = 0;
let isPlaying = false;
let audio;

// ================== INIT FUNCTIONS ==================
document.addEventListener("DOMContentLoaded", () => {
    // Create stars
    createStars();
    
    // Opening button
    document.getElementById("start-button").addEventListener("click", startWebsite);
    
    // Populate content
    populateGallery();
    populateLetter();
    populateReasons();
    initSlideshow();
    initCountdown();
    initQuotes();
    
    // Music
    initMusic();
    
    // Confetti on start
    // Will be triggered after opening
    
    // Smooth scroll for nav
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener("click", function(e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute("href"));
            if (target) target.scrollIntoView({ behavior: "smooth" });
        });
    });
    
    // Heart rain
    setInterval(createFloatingHeart, 280);
});

function startWebsite() {
    const opening = document.getElementById("opening-screen");
    const main = document.getElementById("main-content");
    
    opening.style.opacity = "0";
    
    setTimeout(() => {
        opening.classList.add("hidden");
        main.classList.remove("hidden");
        
        // Start music
        if (audio) {
            audio.play().catch(() => {});
            isPlaying = true;
        }
        
        // Launch confetti
        launchConfetti();
        
        // Start typing
        startTyping();
    }, 1000);
}

// ================== MUSIC ==================
function initMusic() {
    audio = new Audio("assets/music/music.mp3");
    audio.loop = true;
    audio.volume = 0.3;
    
    const toggleBtn = document.getElementById("music-toggle");
    const volumeSlider = document.getElementById("volume-slider");
    
    toggleBtn.addEventListener("click", () => {
        if (isPlaying) {
            audio.pause();
            toggleBtn.textContent = "♫";
        } else {
            audio.play();
            toggleBtn.textContent = "♪";
        }
        isPlaying = !isPlaying;
    });
    
    volumeSlider.addEventListener("input", (e) => {
        audio.volume = parseFloat(e.target.value);
    });
}

// ================== CONFETTI ==================
function launchConfetti() {
    const canvas = document.getElementById("confetti-canvas");
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
    
    const ctx = canvas.getContext("2d");
    let particles = [];
    
    class Particle {
        constructor() {
            this.x = Math.random() * canvas.width;
            this.y = Math.random() * canvas.height - canvas.height;
            this.size = Math.random() * 12 + 6;
            this.speed = Math.random() * 6 + 4;
            this.angle = Math.random() * 360;
            this.color = ["#ff9ecd", "#c084fc", "#fff", "#ffe4f3"][Math.floor(Math.random()*4)];
        }
        
        update() {
            this.y += this.speed;
            this.angle += 3;
        }
        
        draw() {
            ctx.save();
            ctx.translate(this.x, this.y);
            ctx.rotate(this.angle * Math.PI / 180);
            ctx.fillStyle = this.color;
            ctx.fillRect(-this.size/2, -this.size/2, this.size, this.size);
            ctx.restore();
        }
    }
    
    for (let i = 0; i < 180; i++) {
        particles.push(new Particle());
    }
    
    function animateConfetti() {
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        
        particles.forEach((p, i) => {
            p.update();
            p.draw();
            
            if (p.y > canvas.height) {
                particles.splice(i, 1);
            }
        });
        
        if (particles.length > 0) {
            requestAnimationFrame(animateConfetti);
        } else {
            canvas.style.display = "none";
        }
    }
    
    animateConfetti();
    
    // Auto hide canvas after some time
    setTimeout(() => {
        canvas.style.display = "none";
    }, 8000);
}

// ================== STARS & HEARTS ==================
function createStars() {
    const starsContainer = document.querySelector(".stars");
    for (let i = 0; i < 80; i++) {
        const star = document.createElement("div");
        star.style.position = "absolute";
        star.style.width = "3px";
        star.style.height = "3px";
        star.style.background = "white";
        star.style.borderRadius = "50%";
        star.style.left = Math.random() * 100 + "%";
        star.style.top = Math.random() * 100 + "%";
        star.style.opacity = Math.random() * 0.7 + 0.3;
        star.style.animation = `twinkle ${Math.random() * 4 + 3}s infinite alternate`;
        starsContainer.appendChild(star);
    }
}

function createFloatingHeart() {
    const heart = document.createElement("div");
    heart.className = "heart";
    heart.textContent = ["❤️", "💖", "💗"][Math.floor(Math.random()*3)];
    
    heart.style.left = Math.random() * 100 + "vw";
    heart.style.bottom = "-50px";
    heart.style.animationDuration = (Math.random() * 6 + 7) + "s";
    
    document.querySelector(".floating-hearts").appendChild(heart);
    
    setTimeout(() => heart.remove(), 15000);
}

// ================== TYPING EFFECT ==================
let typingIndex = 0;
function startTyping() {
    const element = document.getElementById("typing-text");
    let text = typingStrings[typingIndex];
    let i = 0;
    
    element.innerHTML = "";
    
    const typeInterval = setInterval(() => {
        if (i < text.length) {
            element.innerHTML += text.charAt(i);
            i++;
        } else {
            clearInterval(typeInterval);
            typingIndex = (typingIndex + 1) % typingStrings.length;
            setTimeout(startTyping, 5000);
        }
    }, 60);
}

// ================== GALLERY ==================
function populateGallery() {
    const slidesContainer = document.getElementById("slides");
    
    for (let i = 1; i <= 10; i++) {
        const slide = document.createElement("div");
        slide.className = `slide ${i === 1 ? 'active' : ''}`;
        slide.style.backgroundImage = `url('assets/images/${i}.jpg')`;
        slidesContainer.appendChild(slide);
    }
}

function initSlideshow() {
    let current = 0;
    const slides = document.querySelectorAll(".slide");
    const dotsContainer = document.getElementById("slide-dots");
    
    // Create dots
    for (let i = 0; i < slides.length; i++) {
        const dot = document.createElement("div");
        dot.className = `dot ${i === 0 ? 'active' : ''}`;
        dot.addEventListener("click", () => {
            current = i;
            showSlide(current);
        });
        dotsContainer.appendChild(dot);
    }
    
    const prev = document.querySelector(".prev-btn");
    const next = document.querySelector(".next-btn");
    
    function showSlide(n) {
        slides.forEach((slide, index) => {
            slide.classList.toggle("active", index === n);
        });
        
        const dots = document.querySelectorAll(".dot");
        dots.forEach((dot, index) => {
            dot.classList.toggle("active", index === n);
        });
    }
    
    prev.addEventListener("click", () => {
        current = (current - 1 + slides.length) % slides.length;
        showSlide(current);
    });
    
    next.addEventListener("click", () => {
        current = (current + 1) % slides.length;
        showSlide(current);
    });
    
    // Auto slide
    setInterval(() => {
        current = (current + 1) % slides.length;
        showSlide(current);
    }, 5200);
}

// ================== LETTER ==================
function populateLetter() {
    const letterHTML = `
        Sayangku Nissa,<br><br>
        
        Selamat ulang tahun yang ke-24 yaa, sayangku ❤️🎉

Semoga di usia yang baru ini semua doa dan harapan kamu satu per satu dikabulkan. Semoga selalu diberi kesehatan, kebahagiaan, rezeki yang lancar, dan dikelilingi orang-orang yang sayang sama kamu.

Aku juga bangga banget sama kamu karena udah berhasil melewati sidang skripsi dan dinyatakan lulus. Walaupun masih ada revisi yang harus diselesaikan, aku yakin kamu pasti bisa ngelewatinya dengan baik. Semangat yaa ngerjain revisinya, sedikit lagi semuanya benar-benar selesai dan tinggal menunggu hari wisuda. 🎓🤍

Terima kasih ya udah hadir di hidup aku, udah jadi tempat cerita, tempat pulang, dan seseorang yang selalu bikin hari-hari aku lebih berarti. Semoga di umur 24 ini kita sama-sama terus bertumbuh, saling dukung, saling jaga, dan semoga semua rencana baik kita bisa terwujud satu per satu.

Sekali lagi, happy birthday, sayang. Semoga hari ini jadi awal dari babak baru yang penuh kebahagiaan dan kesuksesan. Aku sayang kamu, lebih dari yang bisa aku ungkapin dengan kata-kata. ❤️🥹

    `;
    
    document.getElementById("letter-body").innerHTML = letterHTML;
}

// ================== REASONS ==================
function populateReasons() {
    const grid = document.getElementById("reasons-grid");
    
    reasons.forEach(reason => {
        const card = document.createElement("div");
        card.className = "reason-card";
        card.innerHTML = `
            <h3>❤️</h3>
            <p>${reason}</p>
        `;
        grid.appendChild(card);
    });
}

// ================== COUNTDOWN ==================
function initCountdown() {
    const daysEl = document.getElementById("days");
    const hoursEl = document.getElementById("hours");
    const minutesEl = document.getElementById("minutes");
    const secondsEl = document.getElementById("seconds");
    const messageEl = document.getElementById("birthday-message");
    
    function updateCountdown() {
        const now = new Date().getTime();
        let distance = birthdayDate - now;
        
        if (distance < 0) {
            // Birthday has passed
            daysEl.textContent = "00";
            hoursEl.textContent = "00";
            minutesEl.textContent = "00";
            secondsEl.textContent = "00";
            messageEl.classList.remove("hidden");
            return;
        }
        
        const days = Math.floor(distance / (1000 * 60 * 60 * 24));
        const hours = Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
        const minutes = Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60));
        const seconds = Math.floor((distance % (1000 * 60)) / 1000);
        
        daysEl.textContent = String(days).padStart(2, '0');
        hoursEl.textContent = String(hours).padStart(2, '0');
        minutesEl.textContent = String(minutes).padStart(2, '0');
        secondsEl.textContent = String(seconds).padStart(2, '0');
    }
    
    updateCountdown();
    setInterval(updateCountdown, 1000);
}

// ================== QUOTES ==================
let quoteIndex = 0;
function initQuotes() {
    const quoteText = document.getElementById("quote-text");
    const quoteAuthor = document.getElementById("quote-author");
    
    function changeQuote() {
        quoteText.style.opacity = 0;
        quoteAuthor.style.opacity = 0;
        
        setTimeout(() => {
            quoteText.textContent = romanticQuotes[quoteIndex].text;
            quoteAuthor.textContent = romanticQuotes[quoteIndex].author;
            
            quoteText.style.opacity = 1;
            quoteAuthor.style.opacity = 1;
            
            quoteIndex = (quoteIndex + 1) % romanticQuotes.length;
        }, 800);
    }
    
    changeQuote();
    setInterval(changeQuote, 6500);
}

// Window resize handler for canvas
window.addEventListener("resize", () => {
    const canvas = document.getElementById("confetti-canvas");
    if (canvas) {
        canvas.width = window.innerWidth;
        canvas.height = window.innerHeight;
    }
});