// --- ตั้งค่าภาพด่านต่างๆ 5 ด่าน ---
const levels = [
    { imgA: "https://s.isanook.com/mv/0/ui/15/78593/img_9486_1528174515.jpg", imgB: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=600", isAi: 'b' },
    { imgA: "https://images.unsplash.com/photo-1554151228-14d9def656e4?q=80&w=600", imgB: "https://s.isanook.com/ca/0/ud/275/1378979/13026_723755437741076_8313306394135938199_n.jpg", isAi: 'a' },
    { imgA: "https://pbs.twimg.com/media/FtuydLeaYAAkBhE.jpg", imgB: "https://images.unsplash.com/photo-1517841905240-472988babdf9?q=80&w=600", isAi: 'b' },
    { imgA: "https://files.gqthailand.com/uploads/men-curly-hairstyle-5.jpg", imgB: "https://images.unsplash.com/photo-1628157588553-5eeea00af15c?q=80&w=600", isAi: 'b' },
    { imgA: "https://images.unsplash.com/photo-1618151313441-bc79b11e5090?q=80&w=600", imgB: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?q=80&w=600", isAi: 'a' }
];

let currentLevel = 0;
let score = 0;
const targetScore = levels.length; 
let timeLeft = 120;
let timerId = null;
let currentLang = 'th';
let isProcessing = false; 

// --- ระบบเปลี่ยนภาษาที่ครอบคลุมทุกหน้า ---
const translations = {
    th: {
        setupTitle: "SYSTEM SETUP", setupSubtitle: "อุปกรณ์ปฏิบัติการของคุณ",
        btnMobile: "มือถือ", btnIpad: "ไอแพด",
        title: "DEEPFAKE DETECTIVE", subtitle: "ระบบวิเคราะห์ข้อมูล: ตรวจจับภาพAI",
        startBtn: "เริ่มภารกิจ", labelTime: "เวลา", labelScore: "คะแนน",
        instruction: " ภาพใดคือภาพที่ถูกสร้างโดย AI?",
        badgeA: "ภาพ A", badgeB: "ภาพ B",
        resSuccess: "ภารกิจสำเร็จ", resFail: "การวิเคราะห์ล้มเหลว",
        resMsgSuccess: "ยอดเยี่ยม! คุณผ่านการทดสอบการวิเคราะห์AI",
        resMsgFail: "คุณถูก AI หลอกลวงเข้าแล้ว!",
        tips: "<b>คำแนะนำ:</b> AI มักจะพลาดเรื่องรายละเอียดเล็กๆ เช่น พื้นหลังเบลอแปลกๆ หรือนิ้วมือที่ผิดรูป",
        restartBtn: "เริ่มการวิเคราะห์ใหม่"
    },
    en: {
        setupTitle: "SYSTEM SETUP", setupSubtitle: "SELECT YOUR OPERATING DEVICE",
        btnMobile: "PHONE", btnIpad: "IPAD",
        title: "DEEPFAKE DETECTIVE", subtitle: "DATA SYSTEM: DETECTING AI ANOMALIES",
        startBtn: "START MISSION", labelTime: "TIME", labelScore: "SCORE",
        instruction: " WHICH IMAGE IS AI-GENERATED?",
        badgeA: "IMAGE A", badgeB: "IMAGE B",
        resSuccess: "MISSION ACCOMPLISHED", resFail: "MISSION FAILED",
        resMsgSuccess: "EXCELLENT! YOU ARE THE DIGITAL GUARDIAN.",
        resMsgFail: "SIGNAL LOST! FAILED TO IDENTIFY THE TRUTH.",
        tips: "<b>ADVICE:</b> AI OFTEN MISSES MICRO-DETAILS LIKE BLURRY BACKGROUNDS OR WEIRD FINGERS.",
        restartBtn: "REBOOT SYSTEM"
    }
};

function switchLang(lang) {
    currentLang = lang;
    document.getElementById('btn-th').classList.toggle('active', lang === 'th');
    document.getElementById('btn-en').classList.toggle('active', lang === 'en');

    const t = translations[lang];
    
    document.getElementById('title-device').innerText = t.setupTitle;
    document.getElementById('title-device').setAttribute('data-text', t.setupTitle); 
    document.getElementById('subtitle-device').innerText = t.setupSubtitle;
    document.getElementById('txt-btn-mobile').innerText = t.btnMobile;
    document.getElementById('txt-btn-ipad').innerText = t.btnIpad;

    document.getElementById('title-start').innerText = t.title;
    document.getElementById('title-start').setAttribute('data-text', t.title); 
    document.getElementById('subtitle-start').innerText = t.subtitle;
    
    document.querySelector('.txt-start-btn').innerText = t.startBtn;
    document.querySelector('.txt-label-time').innerText = t.labelTime;
    document.querySelector('.txt-label-score').innerText = t.labelScore;
    document.querySelector('.txt-instruction').innerText = t.instruction;
    document.querySelector('.txt-badge-a').innerText = t.badgeA;
    document.querySelector('.txt-badge-b').innerText = t.badgeB;
    document.querySelector('.txt-restart-btn').innerText = t.restartBtn;
    document.querySelector('.txt-tips').innerHTML = t.tips;

    updateResultText();
}

function updateResultText() {
    const t = translations[currentLang];
    // ถ้าได้คะแนนเต็มถือว่าสำเร็จ ถ้าไม่เต็มถือว่าล้มเหลว
    if (score === targetScore) {
        document.getElementById('res-status').innerText = t.resSuccess;
        document.getElementById('res-msg').innerText = t.resMsgSuccess;
    } else {
        document.getElementById('res-status').innerText = t.resFail;
        document.getElementById('res-msg').innerText = t.resMsgFail;
    }
}

// --- ฟังก์ชันเลือกอุปกรณ์ ---
function setDevice(deviceType) {
    document.getElementById('screen-device').classList.remove('active');
    document.getElementById('screen-start').classList.add('active');

    const appContainer = document.getElementById('app');
    appContainer.classList.remove('mobile-mode', 'ipad-mode');
    
    if (deviceType === 'mobile') {
        appContainer.classList.add('mobile-mode');
    } else if (deviceType === 'ipad') {
        appContainer.classList.add('ipad-mode');
    }
}

function startMission() {
    document.getElementById('screen-start').classList.remove('active');
    document.getElementById('screen-game').classList.add('active');
    loadLevel();
    startTimer();
}

function loadLevel() {
    const lvl = levels[currentLevel];
    document.getElementById('img-a').src = lvl.imgA;
    document.getElementById('img-b').src = lvl.imgB;
    document.getElementById('score-text').innerText = `${score}/${targetScore}`;
}

// --- ระบบตรวจคำตอบ ---
function guessAI(choice) {
    if (isProcessing) return; 
    isProcessing = true;
    
    const correctChoice = levels[currentLevel].isAi;
    const selectedPanel = document.getElementById('panel-' + choice);

    // เช็คว่าตอบถูกหรือผิด
    if (choice === correctChoice) {
        selectedPanel.classList.add('correct');
        score++; // เพิ่มคะแนนเมื่อตอบถูก
    } else {
        selectedPanel.classList.add('wrong');
        // ตอบผิดไม่หักคะแนนแล้ว แค่แสดงสีแดงเตือนเฉยๆ
    }

    // อัปเดตคะแนนบนหน้าจอทันที
    document.getElementById('score-text').innerText = `${score}/${targetScore}`;

    // หน่วงเวลา 1.2 วินาทีเพื่อให้ผู้เล่นเห็นเอฟเฟกต์ ก่อนไปรูปถัดไป
    setTimeout(() => {
        selectedPanel.classList.remove('correct', 'wrong');
        currentLevel++;
        
        if (currentLevel >= targetScore) {
            // ถ้าครบทุกด่านแล้ว ให้จบเกม
            clearInterval(timerId);
            showResult();
        } else {
            // โหลดด่านถัดไป
            loadLevel();
            isProcessing = false;
        }
    }, 1200); 
}

function startTimer() {
    timerId = setInterval(() => {
        timeLeft--;
        let mins = Math.floor(timeLeft / 60);
        let secs = timeLeft % 60;
        document.getElementById('timer').innerText = 
            `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
        
        if (timeLeft <= 0) {
            clearInterval(timerId);
            showResult(); // หมดเวลาก็สรุปผล
        }
    }, 1000);
}

// --- โชว์ผลลัพธ์เป็นคะแนนดิบ ---
function showResult() {
    updateResultText();
    document.getElementById('screen-game').classList.remove('active');
    document.getElementById('screen-result').classList.add('active');
    
    // แสดงคะแนนเป็นตัวเลข เช่น 3/5, 4/5 แทนเปอร์เซ็นต์
    document.getElementById('res-score').innerText = `${score}/${targetScore}`;

    if (score === targetScore) {
        document.getElementById('res-status').style.color = "var(--neon-cyan)";
        document.getElementById('res-score').style.color = "var(--neon-cyan)";
    } else {
        document.getElementById('res-status').style.color = "var(--neon-pink)";
        document.getElementById('res-score').style.color = "var(--neon-pink)";
    }
    isProcessing = false;
}

function restartMission() {
    score = 0;
    currentLevel = 0;
    timeLeft = 120;
    clearInterval(timerId);
    
    document.getElementById('timer').innerText = "02:00";
    document.getElementById('score-text').innerText = `0/${targetScore}`;
    
    document.getElementById('screen-result').classList.remove('active');
    document.getElementById('screen-game').classList.remove('active');
    document.getElementById('screen-start').classList.remove('active'); 
    document.getElementById('screen-device').classList.add('active'); 
}

document.addEventListener('DOMContentLoaded', () => {
    switchLang('th'); 
});