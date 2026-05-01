// Data Surat
const finalMessage = `Dear Haliza Aulya, wanita yang paling cantik sedunia... ✨

Selamat ulang tahun ya..! 🎂 Di hari yang super spesial ini, aku cuma mau bilang makasih. Makasih udah lahir ke dunia ini, makasih udah bertahan sampai sejauh ini, dan makasih udah milih aku buat jadi bagian dari cerita hidup kamu.

Semoga semua doa baik yang kamu panjatkan didengar sama Tuhan. Semoga rezekinya lancar, sehat selalu, dan dilancarkan segala urusannya... 

Dan iya... aku juga mau minta maaf sebesar-besarnya sama kamu. Karena beberapa hari terakhir, aku udah bikin kamu kecewa dan sakit hati karena perkataan/ketikanku. Aku sadar banget, kalau aku terus-terusan begitu, aku bakalan kehilangan kamu di kemudian hari. Dan itu hal yang paling aku takutin. 🥺

Maafin aku ya sayang... Tetep sayang sama aku yaa. Aku usahakan bakal terus belajar jadi versi yang lebih baik buat kamu. 

I love you endlessly, unconditionally, and always. ❤️✨`;

// --- LOGIKA HOLD TO UNLOCK (LOVE METER) ---
const holdBtn = document.getElementById('hold-btn');
const progressBar = document.getElementById('progress-bar');
const progressText = document.getElementById('progress-text');
const audio = document.getElementById('bg-music');

let pressTimer;
let progress = 0;
let isPressing = false;

// Mencegah menu pop-up (copy/paste/save) muncul saat tombol ditahan di HP
holdBtn.addEventListener('contextmenu', (e) => e.preventDefault());

function startPressing(e) {
    // Mencegah scroll atau zoom saat jari menahan layar
    if (e.cancelable) e.preventDefault(); 
    
    // Mencegah eksekusi ganda jika touch dan mouse terdeteksi bersamaan
    if (isPressing) return; 

    isPressing = true;
    holdBtn.style.transform = 'scale(0.95)'; // Efek tombol ditekan
    
    // Mainkan musik saat layar pertama kali disentuh (Aman untuk kebijakan Mobile)
    if (audio && audio.paused) {
        audio.play().catch(err => console.log("Lagu autoplay ditahan browser HP, menunggu interaksi lebih lanjut."));
    }

    pressTimer = setInterval(() => {
        if (progress < 100) {
            progress += 2; // Kecepatan ngisi bar (2% per interval)
            progressBar.style.width = `${progress}%`;
            progressText.innerText = `${progress}%`;
        } else {
            clearInterval(pressTimer);
            unlockSuccess();
        }
    }, 50); // Tiap 50 milidetik
}

function stopPressing(e) {
    if (e && e.cancelable) e.preventDefault();
    
    isPressing = false;
    clearInterval(pressTimer);
    holdBtn.style.transform = 'scale(1)';
    
    // Kalau dilepas sebelum 100%, energinya turun lagi
    const drainTimer = setInterval(() => {
        if (!isPressing && progress > 0) {
            progress -= 1;
            progressBar.style.width = `${progress}%`;
            progressText.innerText = `${progress}%`;
        } else {
            clearInterval(drainTimer);
        }
    }, 20);
}

// Support untuk Mouse (Laptop/PC)
holdBtn.addEventListener('mousedown', startPressing);
holdBtn.addEventListener('mouseup', stopPressing);
holdBtn.addEventListener('mouseleave', stopPressing);

// Support Penuh untuk Layar Sentuh (HP) - {passive: false} penting untuk mobile!
holdBtn.addEventListener('touchstart', startPressing, { passive: false });
holdBtn.addEventListener('touchend', stopPressing, { passive: false });
holdBtn.addEventListener('touchcancel', stopPressing, { passive: false });

// --- LOGIKA PINDAH LAYAR ---
function unlockSuccess() {
    // Cegah tombol bisa ditekan lagi setelah 100%
    holdBtn.style.pointerEvents = 'none'; 
    
    // Ledakan Confetti saat berhasil
    if (typeof confetti === 'function') {
        confetti({ particleCount: 150, spread: 80, origin: { y: 0.6 } });
    }
    
    document.getElementById('screen-lock').classList.remove('active');
    setTimeout(() => {
        document.getElementById('screen-gallery').classList.add('active');
    }, 500);
}

// --- LOGIKA POLAROID FLIP ---
const polaroids = document.querySelectorAll('.polaroid');
polaroids.forEach(polaroid => {
    polaroid.addEventListener('click', () => {
        polaroid.classList.toggle('flipped'); // Membalikkan foto
    });
});

// --- LOGIKA SURAT & EFEK NGETIK ---
const modal = document.getElementById('letter-modal');
const typeWriterEl = document.getElementById('typewriter');
let typeIdx = 0;
let isTyping = false;

function openLetter() {
    modal.classList.add('show');
    firePetals(); // Hujan kelopak bunga pink
    
    if(!isTyping) {
        isTyping = true;
        typeWriterEl.innerHTML = '';
        typeIdx = 0;
        type();
    }
}

function type() {
    if (typeIdx < finalMessage.length) {
        // Deteksi baris baru (enter) agar di HP rapi
        if (finalMessage.charAt(typeIdx) === '\n') {
            typeWriterEl.innerHTML += '<br>';
        } else {
            typeWriterEl.innerHTML += finalMessage.charAt(typeIdx);
        }
        typeIdx++;
        
        // Auto scroll ke bawah di dalam kotak surat
        const scrollBox = document.querySelector('.scrollable-text');
        scrollBox.scrollTop = scrollBox.scrollHeight;
        
        setTimeout(type, 40); // Kecepatan ngetik
    }
}

function closeLetter() {
    modal.classList.remove('show');
}

// --- EFEK HUJAN KELOPAK BUNGA ---
function firePetals() {
    if (typeof confetti !== 'function') return;
    
    var duration = 10 * 1000;
    var animationEnd = Date.now() + duration;
    // Sesuaikan untuk layar HP
    var defaults = { startVelocity: 20, spread: 360, ticks: 60, zIndex: 1000, colors: ['#ff9a9e', '#fecfef', '#ffffff'] };

    function randomInRange(min, max) { return Math.random() * (max - min) + min; }

    var interval = setInterval(function() {
        var timeLeft = animationEnd - Date.now();
        if (timeLeft <= 0) { return clearInterval(interval); }
        var particleCount = 40 * (timeLeft / duration);
        confetti(Object.assign({}, defaults, { 
            particleCount, 
            origin: { x: randomInRange(0.1, 0.9), y: Math.random() - 0.2 }, 
            shapes: ['circle']
        }));
    }, 250);
}
