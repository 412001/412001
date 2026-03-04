// 1. 定義多國語言資料庫 (包含不同時段的問候)
const i18n = {
    "zh-TW": {
        hello: "你好，世界",
        morning: "願你有個充滿活力的早晨",
        afternoon: "午後的陽光剛好，喝杯茶吧",
        evening: "辛苦了，享受寧靜的夜晚吧",
        speakBtn: "聆聽",
        locale: "zh-TW"
    },
    "en": {
        hello: "Hello World",
        morning: "Wishing you a cozy morning",
        afternoon: "Hope your afternoon is lovely",
        evening: "Have a peaceful evening",
        speakBtn: "Listen",
        locale: "en-US"
    },
    "jp": {
        hello: "こんにちは、世界",
        morning: "素敵な朝をお過ごしください",
        afternoon: "午後も穏やかな時間を",
        evening: "一日の疲れを癒してください",
        speakBtn: "聞く",
        locale: "ja-JP"
    },
    "fr": {
        hello: "Bonjour le monde",
        morning: "Passez une matinée agréable",
        afternoon: "Bon après-midi à vous",
        evening: "Profitez de votre soirée",
        speakBtn: "Écouter",
        locale: "fr-FR"
    },
    "es": {
        hello: "Hola Mundo",
        morning: "Te deseo una mañana acogedora",
        afternoon: "Espero que tengas una linda tarde",
        evening: "Que tengas una noche tranquila",
        speakBtn: "Escuchar",
        locale: "es-ES"
    }
};

// 2. DOM 元素選取
const langSelector = document.getElementById('languageSelector');
const greetingEl = document.getElementById('greeting');
const subGreetingEl = document.getElementById('subGreeting');
const timeIcon = document.getElementById('timeIcon');
const btnSpeak = document.getElementById('btnSpeak');
const btnTextSpeak = document.getElementById('btnTextSpeak');
const btnCopy = document.getElementById('btnCopy');

// 3. 獲取當前時段 (Morning / Afternoon / Evening)
function getTimePeriod() {
    const hour = new Date().getHours();
    if (hour >= 5 && hour < 12) return 'morning';
    if (hour >= 12 && hour < 18) return 'afternoon';
    return 'evening';
}

// 4. 更新畫面圖示與背景感知
function updateTimeVisuals() {
    const period = getTimePeriod();
    if (period === 'morning') {
        timeIcon.className = 'fas fa-coffee'; // 早晨咖啡
    } else if (period === 'afternoon') {
        timeIcon.className = 'fas fa-sun';    // 午後太陽
    } else {
        timeIcon.className = 'fas fa-moon';   // 夜晚月亮
    }
}

// 5. 核心更新邏輯
function updateContent() {
    const lang = langSelector.value;
    const period = getTimePeriod();
    const data = i18n[lang];

    // 文字漸變動畫效果 (淡出 -> 換字 -> 淡入)
    greetingEl.style.opacity = 0;
    subGreetingEl.style.opacity = 0;

    setTimeout(() => {
        greetingEl.textContent = data.hello;
        subGreetingEl.textContent = data[period]; // 根據時段選取不同問候
        btnTextSpeak.textContent = data.speakBtn;
        
        greetingEl.style.opacity = 1;
        subGreetingEl.style.opacity = 1;
    }, 200);

    updateTimeVisuals();
}

// 6. 強大功能：文字轉語音 (Text-to-Speech)
function speakGreeting() {
    const lang = langSelector.value;
    const data = i18n[lang];
    const textToSpeak = `${data.hello}. ${data[getTimePeriod()]}`;
    
    // 停止之前的語音
    window.speechSynthesis.cancel();

    const utterance = new SpeechSynthesisUtterance(textToSpeak);
    utterance.lang = data.locale;
    utterance.rate = 0.9; //稍微放慢語速，聽起來更溫柔
    utterance.pitch = 1;
    
    window.speechSynthesis.speak(utterance);
}

// 7. 複製功能
function copyToClipboard() {
    const text = `${greetingEl.textContent} - ${subGreetingEl.textContent}`;
    navigator.clipboard.writeText(text).then(() => {
        alert("已複製溫馨問候！");
    });
}

// 8. 事件監聽
langSelector.addEventListener('change', updateContent);
btnSpeak.addEventListener('click', speakGreeting);
btnCopy.addEventListener('click', copyToClipboard);

// 初始化：嘗試偵測瀏覽器語言，若無則預設中文
const browserLang = navigator.language.slice(0, 2); 
// 簡單對應：若瀏覽器語言在我們的列表中則選取，否則預設 zh-TW
if (['zh', 'en', 'jp', 'fr', 'es'].includes(browserLang)) {
     // 這裡需要做一點 mapping，因為我們 value 是 zh-TW, en 等
     if(browserLang === 'zh') langSelector.value = 'zh-TW';
     else langSelector.value = browserLang;
}

// 啟動
updateContent();