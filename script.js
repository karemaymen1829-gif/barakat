/* ══════════════════════════════════════════════════════════════════
   إعدادات المحتوى القابل للتعديل بسهولة (نسخة الصاحب — iOS 27 Glass)
══════════════════════════════════════════════════════════════════ */
const APP_CONFIG = {
  password: "1212",

  wrongPasswordMessages: [
    "لأ يا نجم مش دي.. شوف التلميح اللي تحت 😂",
    "قرّبت أوي يا صاحبي.. جرّب تاني ✨",
    "يا عم ركّز! التاريخ اللي بينّا 🤝"
  ],

  heroBadge: "🤝 رسالة من القلب لصاحب العمر",
  heroTitle: "إلى صاحبي وأخويا اللي الدنيا ما تجيبش زيه اتنين",
  letterParagraphs: [
    "في ناس بتعدّي في حياتك وتروح، وفي ناس زيك يا صاحبي وجودهم بيغيّر شكل الأيام كلها. إنت مش مجرد صديق بنتكلم ونضحك معاه وخلاص، إنت الأخ اللي الدنيا هديتني إياه، والسند اللي أقول له كل حاجة من غير ما أفكر مرتين.",
    "شكراً على كل ضحكة طالعة من القلب، وعلى كل موقف وقفت فيه في ضهري من غير ما أطلب. شكراً لأنك بتسمعني حتى في لحظات الصمت، وبتفضل ثابت وجدع مهما الظروف اتغيّرت أو المسافات بعدت.",
    "ربنا يديم الصحوبية الحلوة اللي بينّا طول العمر، ويكتبلك كل الخير والنجاح والفرح اللي تستاهله، وتفضل دايماً في ضهري وأنا في ضهرك يا أغلى صاحب."
  ],
  signature: "أخوك وصاحبك اللي يفتخر بيك دايماً 🤝💙",

  reasons: [
    {
      icon: "⚡",
      title: "جدعنة المواقف",
      text: "في وقت الجد بتظهر قبل ما حد ينادي، وده أكتر شيء يبيّن معدنك الأصيل."
    },
    {
      icon: "😂",
      title: "ضحكتنا اللي ما بتخلصش",
      text: "معاك أبسط قعدة بتتحوّل لذكرى حلوة، وأصعب يوم بيعدّي وكأنه مش موجود."
    },
    {
      icon: "🤝",
      title: "ثقة من غير شروط",
      text: "بعرف إني أقدر أتكلم معاك على طبيعتي تماماً، وإني في ضهر أمين دايماً."
    },
    {
      icon: "🔥",
      title: "دعمك المستمر",
      text: "دايماً أول واحد يفرح لنجاحي ويشجعني أكمل لما أحس إني تعبان أو متردد."
    },
    {
      icon: "🌟",
      title: "أصلك الطيب",
      text: "قلبك نضيف ونيتك صافية، ودي حاجة نادرة جداً في الزمن ده."
    },
    {
      icon: "💙",
      title: "عشرة العمر",
      text: "السنين بتعدّي وكل يوم بتثبتلي إنك مش بس صاحب، إنت أخ بجد."
    }
  ],

  promisesTitle: "عهد الصحوبية اللي بينّا",
  promises: [
    "هفضل دايماً في ضهرك وسندك في الحلوة قبل المرّة.",
    "أسرارك وكلامك في بير مالوش قرار بينّا للأبد.",
    "نجاحك نجاحي وفرحتك هي نفسها فرحتي يا أخويا.",
    "مهما شغلتنا الدنيا هتفضل دايماً أغلى صاحب في حياتي."
  ],

  loveNotes: [
    "الصاحب الجدع رزق.. وأنا ربنا رزقني بيك يا أخويا 💙",
    "أحلى ذكرياتي فيها اسمك وضحكتك وقعداتنا اللي ما تتعوّضش 😂✨",
    "لو الدنيا كلها قلبت، أعرف إن في راجل واحد عمري ما هقلق وأنا معاه 🤝",
    "شكراً إنك دايماً حقيقي ومن غير تصنّع في زمن كله مجاملات 🌟",
    "ربنا يجمعنا دايماً على الخير والنجاح والضحكة الصافية يا صاحبي 🔥",
    "إنت من الناس القليلة اللي الواحد يدعي لها من قلبه في كل وقت 🤍"
  ],

  footerText: "صُمّمت بكل تقدير ووفاء.. لصاحبي وأخويا الغالي 🤝✨"
};

/* ══════════════════════════════════════════════════════════════════
   تعبئة المحتوى في الصفحة
══════════════════════════════════════════════════════════════════ */
function renderContent() {
  document.getElementById("heroBadge").textContent = APP_CONFIG.heroBadge;
  document.getElementById("heroTitle").textContent = APP_CONFIG.heroTitle;

  const paragraphsEl = document.getElementById("letterParagraphs");
  paragraphsEl.innerHTML = "";
  APP_CONFIG.letterParagraphs.forEach((text) => {
    const p = document.createElement("p");
    p.textContent = text;
    paragraphsEl.appendChild(p);
  });

  document.getElementById("heroSignature").textContent = APP_CONFIG.signature;

  const reasonsGrid = document.getElementById("reasonsGrid");
  reasonsGrid.innerHTML = "";
  APP_CONFIG.reasons.forEach((item) => {
    const card = document.createElement("article");
    card.className = "glass-card reason-card";

    const icon = document.createElement("div");
    icon.className = "reason-icon";
    icon.setAttribute("aria-hidden", "true");
    icon.textContent = item.icon;

    const title = document.createElement("h3");
    title.textContent = item.title;

    const desc = document.createElement("p");
    desc.textContent = item.text;

    card.appendChild(icon);
    card.appendChild(title);
    card.appendChild(desc);
    reasonsGrid.appendChild(card);
  });

  document.getElementById("promisesTitle").textContent = APP_CONFIG.promisesTitle;
  const promisesList = document.getElementById("promisesList");
  promisesList.innerHTML = "";
  APP_CONFIG.promises.forEach((text) => {
    const li = document.createElement("li");
    li.className = "promise-item";

    const dot = document.createElement("span");
    dot.className = "p-dot";
    dot.setAttribute("aria-hidden", "true");
    dot.textContent = "💠";

    const span = document.createElement("span");
    span.textContent = text;

    li.appendChild(dot);
    li.appendChild(span);
    promisesList.appendChild(li);
  });

  document.getElementById("loveNoteDisplay").textContent = APP_CONFIG.loveNotes[0];
  document.getElementById("footerText").textContent = APP_CONFIG.footerText;
}

/* ══════════════════════════════════════════════════════════════════
   فقاعات زجاجية شفافة وعناصر خفيفة بنمط iOS
══════════════════════════════════════════════════════════════════ */
function initFloatingSpace() {
  const container = document.getElementById("floatingSpace");
  const bubbleCount = window.innerWidth < 600 ? 12 : 20;

  for (let i = 0; i < bubbleCount; i++) {
    const b = document.createElement("span");
    b.className = "glass-bubble";
    const size = 22 + Math.random() * 44;
    const duration = 16 + Math.random() * 18;
    b.style.width = size + "px";
    b.style.height = size + "px";
    b.style.left = Math.random() * 100 + "%";
    b.style.animationDuration = duration + "s";
    b.style.animationDelay = (-Math.random() * duration).toFixed(1) + "s";
    b.style.setProperty("--drift-x", (Math.random() * 80 - 40).toFixed(1) + "px");
    b.style.setProperty("--item-opacity", (0.28 + Math.random() * 0.34).toFixed(2));
    container.appendChild(b);
  }

  const symbols = ["✨", "🤝", "⚡", "💙", "🌟", "🔥"];
  const itemCount = window.innerWidth < 600 ? 10 : 16;
  for (let i = 0; i < itemCount; i++) {
    const el = document.createElement("span");
    el.className = "space-item";
    el.textContent = symbols[i % symbols.length];
    const duration = 14 + Math.random() * 16;
    el.style.fontSize = (15 + Math.random() * 15).toFixed(0) + "px";
    el.style.left = Math.random() * 100 + "%";
    el.style.animationDuration = duration + "s";
    el.style.animationDelay = (-Math.random() * duration).toFixed(1) + "s";
    el.style.setProperty("--drift-x", (Math.random() * 90 - 45).toFixed(1) + "px");
    el.style.setProperty("--item-opacity", (0.35 + Math.random() * 0.35).toFixed(2));
    container.appendChild(el);
  }

  const starCount = window.innerWidth < 600 ? 20 : 34;
  for (let i = 0; i < starCount; i++) {
    const star = document.createElement("span");
    star.className = "twinkle-star";
    const s = 2 + Math.random() * 4;
    star.style.width = s + "px";
    star.style.height = s + "px";
    star.style.top = Math.random() * 100 + "%";
    star.style.left = Math.random() * 100 + "%";
    star.style.animationDuration = (2.2 + Math.random() * 3.6).toFixed(2) + "s";
    star.style.animationDelay = (-Math.random() * 4).toFixed(2) + "s";
    container.appendChild(star);
  }
}

/* ══════════════════════════════════════════════════════════════════
   نظام الصوت والموسيقى
══════════════════════════════════════════════════════════════════ */
const bgMusic = document.getElementById("bgMusic");
const audioToggleBtn = document.getElementById("audioToggleBtn");
const audioIconOn = document.getElementById("audioIconOn");
const audioIconOff = document.getElementById("audioIconOff");
const audioLabel = document.getElementById("audioLabel");
const toastEl = document.getElementById("toast");

let toastTimer = null;
let isMuted = false;

function showToast(message) {
  toastEl.textContent = message;
  toastEl.classList.add("show");
  if (toastTimer) clearTimeout(toastTimer);
  toastTimer = setTimeout(() => {
    toastEl.classList.remove("show");
  }, 3600);
}

function hasAudioSource() {
  const srcAttr = bgMusic.getAttribute("src");
  const sourceEl = bgMusic.querySelector("source");
  const sourceSrc = sourceEl ? sourceEl.getAttribute("src") : "";
  return Boolean((srcAttr && srcAttr.trim()) || (sourceSrc && sourceSrc.trim()));
}

function updateAudioUI(playing) {
  audioIconOn.style.display = playing ? "block" : "none";
  audioIconOff.style.display = playing ? "none" : "block";
  audioToggleBtn.classList.toggle("is-playing", playing);
  audioToggleBtn.setAttribute("aria-pressed", String(playing));
  audioLabel.textContent = playing ? "إيقاف" : "الصوت";
}

function tryPlayMusic(showMissingHint = false) {
  if (!hasAudioSource()) {
    if (showMissingHint) {
      showToast("حط ملف الأغنية باسم song.mp3 جوه نفس المجلد عشان الصوت يشتغل 🎵");
    }
    return;
  }
  bgMusic.muted = false;
  isMuted = false;
  const playPromise = bgMusic.play();
  if (playPromise !== undefined) {
    playPromise
      .then(() => updateAudioUI(true))
      .catch(() => updateAudioUI(false));
  }
}

audioToggleBtn.addEventListener("click", () => {
  if (!hasAudioSource()) {
    showToast("حط ملف الأغنية باسم song.mp3 جوه نفس المجلد عشان الصوت يشتغل 🎵");
    return;
  }
  if (bgMusic.paused || isMuted) {
    isMuted = false;
    bgMusic.muted = false;
    bgMusic.play().then(() => updateAudioUI(true)).catch(() => updateAudioUI(false));
  } else {
    isMuted = true;
    bgMusic.pause();
    updateAudioUI(false);
  }
});

/* ══════════════════════════════════════════════════════════════════
   انفجار احتفالي بألوان iOS (Canvas Confetti)
══════════════════════════════════════════════════════════════════ */
const confettiCanvas = document.getElementById("confettiCanvas");
const ctx = confettiCanvas.getContext("2d");
let confettiParticles = [];
let confettiRaf = null;

function resizeConfettiCanvas() {
  const dpr = Math.min(window.devicePixelRatio || 1, 2);
  confettiCanvas.width = window.innerWidth * dpr;
  confettiCanvas.height = window.innerHeight * dpr;
  confettiCanvas.style.width = window.innerWidth + "px";
  confettiCanvas.style.height = window.innerHeight + "px";
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
}

window.addEventListener("resize", resizeConfettiCanvas);
resizeConfettiCanvas();

function launchConfetti(burstCount = 80) {
  const colors = ["#007aff", "#38bdf8", "#818cf8", "#34d399", "#ffffff", "#fbbf24"];
  const glyphs = ["✨", "🤝", "💙", "🔥", "⚡"];
  const originX = window.innerWidth / 2;
  const originY = window.innerHeight * 0.42;

  for (let i = 0; i < burstCount; i++) {
    const angle = Math.random() * Math.PI * 2;
    const speed = 3 + Math.random() * 9.5;
    const isEmoji = Math.random() < 0.3;

    confettiParticles.push({
      x: originX + (Math.random() - 0.5) * 60,
      y: originY + (Math.random() - 0.5) * 40,
      vx: Math.cos(angle) * speed,
      vy: Math.sin(angle) * speed - (4.5 + Math.random() * 3.5),
      gravity: 0.14 + Math.random() * 0.08,
      size: isEmoji ? 18 + Math.random() * 14 : 6 + Math.random() * 8,
      color: colors[Math.floor(Math.random() * colors.length)],
      glyph: isEmoji ? glyphs[Math.floor(Math.random() * glyphs.length)] : null,
      rotation: Math.random() * Math.PI * 2,
      rotSpeed: (Math.random() - 0.5) * 0.16,
      life: 1,
      decay: 0.006 + Math.random() * 0.006
    });
  }

  if (!confettiRaf) {
    confettiRaf = requestAnimationFrame(animateConfetti);
  }
}

function animateConfetti() {
  ctx.clearRect(0, 0, window.innerWidth, window.innerHeight);

  for (let i = confettiParticles.length - 1; i >= 0; i--) {
    const p = confettiParticles[i];
    p.x += p.vx;
    p.y += p.vy;
    p.vy += p.gravity;
    p.vx *= 0.99;
    p.rotation += p.rotSpeed;
    p.life -= p.decay;

    if (p.life <= 0 || p.y > window.innerHeight + 60) {
      confettiParticles.splice(i, 1);
      continue;
    }

    ctx.save();
    ctx.globalAlpha = Math.max(0, p.life);
    ctx.translate(p.x, p.y);
    ctx.rotate(p.rotation);

    if (p.glyph) {
      ctx.font = `${p.size}px serif`;
      ctx.textAlign = "center";
      ctx.textBaseline = "middle";
      ctx.fillText(p.glyph, 0, 0);
    } else {
      ctx.fillStyle = p.color;
      ctx.beginPath();
      ctx.arc(0, 0, p.size * 0.55, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.restore();
  }

  if (confettiParticles.length > 0) {
    confettiRaf = requestAnimationFrame(animateConfetti);
  } else {
    confettiRaf = null;
    ctx.clearRect(0, 0, window.innerWidth, window.innerHeight);
  }
}

/* ══════════════════════════════════════════════════════════════════
   شاشة الأسئلة التفاعلية بين الصحاب (4 نقلات + ظهور الإثبات في 5 + اختفاء في 6)
══════════════════════════════════════════════════════════════════ */
const QUIZ_STEPS = [
  {
    pill: "سؤال صحاب 1 من 2 🤝",
    emblem: "😎",
    question: "قول بصراحة.. مش أنا أجدع صاحب عرفته في حياتك؟",
    yesText: "أيوه طبعاً إنت أخويا وحبيبي 🤝",
    noText: "لأ في أجدع",
    teases: [
      "الزرار هرب.. اعترف بقى يا نجم 😂",
      "مش هتلاحقه يا صاحبي ✨",
      "هو في زيي أصلاً؟ 😎",
      "بطّل عناد وقول الحقيقة 🔥",
      "أخيراً ظهرلك الاختيار الصح جنبه.. دوس عليه يا أخويا 🤝",
      "خلاص مفيش قدامك غير الاعتراف 💙"
    ]
  },
  {
    pill: "سؤال صحاب 2 من 2 🔥",
    emblem: "⚡",
    question: "مين اللي دايماً في ضهرك في وقت الجد قبل الضحك؟",
    yesText: "إنت يا صاحبي للأبد 💙",
    noText: "حد تاني",
    teases: [
      "لأ لأ.. مش هتعدّيها كده 😂",
      "الزرار ده بيفهم في الجدعنة ⚡",
      "ركّز يا عم.. العِشرة ما تهونش 🤝",
      "آخر نقلة وبعدها يبان الصح ✨",
      "أخيراً ظهرلك الاختيار الصح جنبه.. اختار بقى 🔥",
      "خلاص مفيش قدامك غير «إنت يا صاحبي للأبد 💙»"
    ]
  }
];

const quizScreen = document.getElementById("quizScreen");
const quizCard = document.getElementById("quizCard");
const quizStepPill = document.getElementById("quizStepPill");
const quizEmblem = document.getElementById("quizEmblem");
const quizQuestion = document.getElementById("quizQuestion");
const quizYesBtn = document.getElementById("quizYesBtn");
const quizNoBtn = document.getElementById("quizNoBtn");
const quizTease = document.getElementById("quizTease");
const quizActions = quizYesBtn.parentElement;

const lockScreen = document.getElementById("lockScreen");
const lockCard = document.getElementById("lockCard");
const loveContent = document.getElementById("loveContent");
const passwordForm = document.getElementById("passwordForm");
const passwordInput = document.getElementById("passwordInput");
const errorMsg = document.getElementById("errorMsg");
const togglePasswordBtn = document.getElementById("togglePasswordBtn");
const eyeOpen = document.getElementById("eyeOpen");
const eyeClosed = document.getElementById("eyeClosed");
const hintToggleBtn = document.getElementById("hintToggleBtn");
const hintBox = document.getElementById("hintBox");

let currentQuizStep = 0;
let quizClickCount = 0;
let yesRevealed = false;

function returnNoButtonToCard() {
  if (quizNoBtn.parentElement !== quizActions) {
    quizActions.appendChild(quizNoBtn);
  }
  quizNoBtn.classList.remove("is-fleeing");
  quizNoBtn.style.left = "";
  quizNoBtn.style.top = "";
  quizNoBtn.style.transform = "";
}

function resetQuizButtons() {
  quizClickCount = 0;
  yesRevealed = false;
  returnNoButtonToCard();
  quizNoBtn.classList.remove("is-gone");
  quizYesBtn.classList.add("is-hidden-btn");
  quizYesBtn.style.transform = "";
  quizTease.textContent = "";
  quizTease.classList.remove("visible");
}

function renderQuizStep(index) {
  const step = QUIZ_STEPS[index];
  quizStepPill.textContent = step.pill;
  quizEmblem.textContent = step.emblem;
  quizQuestion.textContent = step.question;
  quizYesBtn.textContent = step.yesText;
  quizNoBtn.textContent = step.noText;
  resetQuizButtons();
}

function pickSafeScreenSpot(prevLeft, prevTop, btnW, btnH) {
  const pad = 22;
  const topSafe = 84;
  const maxX = Math.max(pad, window.innerWidth - btnW - pad);
  const maxY = Math.max(topSafe, window.innerHeight - btnH - pad);

  let newX = pad;
  let newY = topSafe;
  for (let attempt = 0; attempt < 16; attempt++) {
    const cx = pad + Math.random() * (maxX - pad);
    const cy = topSafe + Math.random() * (maxY - topSafe);
    if (Math.hypot(cx - prevLeft, cy - prevTop) > Math.min(180, window.innerWidth * 0.28)) {
      newX = cx;
      newY = cy;
      break;
    }
    newX = cx;
    newY = cy;
  }
  return { x: Math.round(newX), y: Math.round(newY) };
}

function handleNoButtonClick(event) {
  if (quizNoBtn.classList.contains("is-gone")) return;
  if (event) {
    event.preventDefault();
    event.stopPropagation();
  }

  const step = QUIZ_STEPS[currentQuizStep];

  // الضغطة 6 -> يختفي الزرار الهارب ويفضل زر الإثبات فقط
  if (yesRevealed) {
    returnNoButtonToCard();
    quizNoBtn.classList.add("is-gone");
    quizTease.textContent = step.teases[step.teases.length - 1];
    quizTease.classList.add("visible");
    quizYesBtn.style.transform = "scale(1.04)";
    return;
  }

  quizClickCount += 1;

  // الضغطات 1-4 -> يتحرك لمكان واضح آخر في الشاشة
  if (quizClickCount <= 4) {
    const rect = quizNoBtn.getBoundingClientRect();
    const btnW = Math.max(rect.width || 185, 160);
    const btnH = Math.max(rect.height || 52, 48);

    if (quizNoBtn.parentElement !== document.body) {
      quizNoBtn.style.left = `${Math.round(rect.left)}px`;
      quizNoBtn.style.top = `${Math.round(rect.top)}px`;
      document.body.appendChild(quizNoBtn);
      quizNoBtn.classList.add("is-fleeing");
      void quizNoBtn.offsetWidth;
    }

    const spot = pickSafeScreenSpot(rect.left, rect.top, btnW, btnH);
    const rot = ((quizClickCount % 2 === 0 ? 1 : -1) * (3 + quizClickCount)).toFixed(1);

    quizNoBtn.style.left = `${spot.x}px`;
    quizNoBtn.style.top = `${spot.y}px`;
    quizNoBtn.style.transform = `rotate(${rot}deg)`;

    const teaseIdx = Math.min(quizClickCount - 1, step.teases.length - 3);
    quizTease.textContent = `${step.teases[teaseIdx]} (${quizClickCount}/4)`;
    quizTease.classList.add("visible");
    return;
  }

  // الضغطة 5 -> يرجع الزرار جنب زر الإثبات داخل البطاقة
  yesRevealed = true;
  returnNoButtonToCard();
  quizYesBtn.classList.remove("is-hidden-btn");
  quizTease.textContent = step.teases[step.teases.length - 2];
  quizTease.classList.add("visible");
}

quizNoBtn.addEventListener("click", handleNoButtonClick);

window.addEventListener("resize", () => {
  if (quizNoBtn.classList.contains("is-fleeing")) {
    const rect = quizNoBtn.getBoundingClientRect();
    const pad = 20;
    const maxX = Math.max(pad, window.innerWidth - rect.width - pad);
    const maxY = Math.max(84, window.innerHeight - rect.height - pad);
    quizNoBtn.style.left = `${Math.round(Math.min(Math.max(rect.left, pad), maxX))}px`;
    quizNoBtn.style.top = `${Math.round(Math.min(Math.max(rect.top, 84), maxY))}px`;
  }
});

quizYesBtn.addEventListener("click", () => {
  if (!isMuted && hasAudioSource() && bgMusic.paused) {
    tryPlayMusic(false);
  }

  if (currentQuizStep < QUIZ_STEPS.length - 1) {
    launchConfetti(42);
    quizCard.classList.add("step-swap");
    returnNoButtonToCard();
    quizNoBtn.classList.add("is-gone");

    setTimeout(() => {
      currentQuizStep += 1;
      renderQuizStep(currentQuizStep);
      quizCard.classList.remove("step-swap");
    }, 340);
  } else {
    launchConfetti(70);
    returnNoButtonToCard();
    quizNoBtn.classList.add("is-gone");
    quizScreen.classList.add("fade-out");

    setTimeout(() => {
      quizScreen.style.display = "none";
      lockScreen.classList.remove("is-hidden");
      lockScreen.style.display = "flex";
      requestAnimationFrame(() => {
        requestAnimationFrame(() => {
          lockScreen.classList.remove("fade-out");
          lockScreen.style.opacity = "1";
          lockScreen.style.transform = "scale(1) translateY(0)";
          window.scrollTo({ top: 0, behavior: "smooth" });
        });
      });
    }, 560);
  }
});

/* ══════════════════════════════════════════════════════════════════
   منطق شاشة القفل والانتقال للصفحة الداخلية
══════════════════════════════════════════════════════════════════ */
let wrongAttempts = 0;

togglePasswordBtn.addEventListener("click", () => {
  const showing = passwordInput.type === "text";
  passwordInput.type = showing ? "password" : "text";
  eyeOpen.style.display = showing ? "block" : "none";
  eyeClosed.style.display = showing ? "none" : "block";
  passwordInput.focus();
});

hintToggleBtn.addEventListener("click", () => {
  hintBox.classList.toggle("open");
});

passwordInput.addEventListener("input", () => {
  passwordInput.classList.remove("is-error");
  errorMsg.classList.remove("visible");
});

function unlockPage() {
  tryPlayMusic(false);
  launchConfetti(90);
  setTimeout(() => launchConfetti(50), 360);

  lockScreen.classList.add("fade-out");
  setTimeout(() => {
    lockScreen.style.display = "none";
    loveContent.classList.add("visible");
    requestAnimationFrame(() => {
      requestAnimationFrame(() => {
        loveContent.classList.add("zoom-in");
        window.scrollTo({ top: 0, behavior: "smooth" });
      });
    });
  }, 620);
}

passwordForm.addEventListener("submit", (e) => {
  e.preventDefault();

  if (!isMuted && hasAudioSource() && bgMusic.paused) {
    tryPlayMusic(false);
  }

  const entered = passwordInput.value.trim().toLowerCase();
  const target = APP_CONFIG.password.trim().toLowerCase();

  if (entered === target) {
    errorMsg.classList.remove("visible");
    passwordInput.classList.remove("is-error");
    unlockPage();
  } else {
    const msgs = APP_CONFIG.wrongPasswordMessages;
    errorMsg.textContent = msgs[wrongAttempts % msgs.length];
    wrongAttempts += 1;

    passwordInput.classList.add("is-error");
    errorMsg.classList.add("visible");

    lockCard.classList.remove("shake");
    void lockCard.offsetWidth;
    lockCard.classList.add("shake");
    passwordInput.focus();
  }
});

let currentNoteIndex = 0;
const loveNoteDisplay = document.getElementById("loveNoteDisplay");
const newNoteBtn = document.getElementById("newNoteBtn");
const celebrateBtn = document.getElementById("celebrateBtn");
const relockBtn = document.getElementById("relockBtn");

newNoteBtn.addEventListener("click", () => {
  loveNoteDisplay.classList.add("swap");
  setTimeout(() => {
    currentNoteIndex = (currentNoteIndex + 1) % APP_CONFIG.loveNotes.length;
    loveNoteDisplay.textContent = APP_CONFIG.loveNotes[currentNoteIndex];
    loveNoteDisplay.classList.remove("swap");
  }, 280);
  launchConfetti(30);
});

celebrateBtn.addEventListener("click", () => {
  launchConfetti(75);
});

relockBtn.addEventListener("click", () => {
  loveContent.classList.remove("zoom-in");
  setTimeout(() => {
    loveContent.classList.remove("visible");
    lockScreen.classList.remove("is-hidden");
    lockScreen.style.display = "flex";
    lockScreen.style.opacity = "1";
    lockScreen.style.transform = "scale(1) translateY(0)";
    passwordInput.value = "";
    errorMsg.classList.remove("visible");
    passwordInput.classList.remove("is-error");
    requestAnimationFrame(() => {
      lockScreen.classList.remove("fade-out");
      window.scrollTo({ top: 0, behavior: "smooth" });
    });
  }, 500);
});

/* تهيئة الصفحة */
renderQuizStep(0);
renderContent();
initFloatingSpace();

// محاولة تشغيل الصوت تلقائياً عند فتح الصفحة
window.addEventListener("load", () => {
  tryPlayMusic(false);
});

const startOnFirstTouch = () => {
  if (!isMuted && hasAudioSource() && bgMusic.paused) {
    tryPlayMusic(false);
  }
  document.removeEventListener("pointerdown", startOnFirstTouch);
  document.removeEventListener("keydown", startOnFirstTouch);
};
document.addEventListener("pointerdown", startOnFirstTouch, { once: true });
document.addEventListener("keydown", startOnFirstTouch, { once: true });
