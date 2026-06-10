const defaults = {
  startTime: "09:30",
  endTime: "18:30",
  hourlyRate: 88,
  activePet: "cat",
  customPets: [],
  goalName: "喜欢的东西",
  goalPrice: 299,
  eventName: "吃午饭",
  eventTime: "12:00",
  points: 0,
  effectsEnabled: true,
  eventAwardedKey: "",
  eventRemindedKey: "",
  totalEarned: 0,
  lastSavedDate: "",
  workDays: 1
};

const translations = {
  zh: {
    "meta.title": "上班陪伴",
    "label.startTime": "上班",
    "label.endTime": "下班",
    "label.hourlyRate": "时薪",
    "label.reminderTime": "提醒时间",
    "label.reminderContent": "提醒内容",
    "label.cameraUrl": "摄像头地址",
    "label.goalName": "想要的东西",
    "label.goalPrice": "小目标价格",
    "placeholder.cameraUrl": "rtsp:// 或 https:// 家庭摄像头地址",
    "placeholder.petName": "不填就显示宠物",
    "button.save": "保存",
    "button.openCamera": "打开摄像头",
    "button.closeCamera": "关闭摄像头",
    "button.capture": "拍照",
    "button.connectPreview": "连接预览",
    "button.screenshot": "截图",
    "button.talk": "对讲",
    "button.feed": "投喂",
    "button.cancel": "取消",
    "button.confirmAdd": "确认添加",
    "button.effectsOn": "停止赚钱",
    "button.effectsOff": "开始赚钱",
    "nav.home": "首页",
    "nav.camera": "摄像头",
    "nav.profile": "我的",
    "hero.title": "和{pet}一起赚钱",
    "pet.defaultCat": "小猫",
    "pet.fallbackName": "宠物",
    "pet.add": "添加",
    "pet.delete": "删除",
    "pet.deleteLabel": "删除{pet}",
    "profile.eyebrow": "个人页面",
    "profile.title": "陪班收入账本",
    "profile.name": "我的宠物",
    "profile.copy": "上传照片，选择陪你赚钱的小伙伴。",
    "profile.avatar": "宠",
    "profile.myPets": "我的宠物",
    "profile.petLibrary": "宠物库",
    "stats.today": "今日收入",
    "stats.total": "累计收入",
    "stats.goal": "小目标",
    "stats.days": "陪伴天数",
    "stats.points": "积分",
    "camera.eyebrow": "家里在线",
    "camera.title": "看看毛孩子在干嘛",
    "camera.stateOff": "未连接摄像头",
    "camera.stateOn": "摄像头已打开，本地预览中",
    "camera.stateUnsupported": "当前环境不支持摄像头",
    "camera.stateDenied": "无法打开摄像头，请检查浏览器权限",
    "camera.stateClosing": "摄像头已关闭",
    "camera.stateCaptured": "已拍照，照片只保存在当前页面预览",
    "camera.stateUrlConnected": "已连接：客厅摄像头预览中",
    "camera.stateUrlMissing": "请输入摄像头地址",
    "camera.fileHint": "如果直接双击打开页面，浏览器可能不允许使用摄像头，请用 localhost 或 HTTPS 测试。",
    "camera.photoEyebrow": "本地预览",
    "camera.photoTitle": "刚刚拍到的画面",
    "modal.addPetTitle": "添加我的宠物",
    "modal.cutoutNote": "已自动抠出宠物外形，确认后会保存到我的宠物。",
    "modal.petName": "宠物名字（可选）",
    "status.calculating": "正在计算",
    "status.before": "还没开工",
    "status.working": "正在上班",
    "status.done": "已经下班",
    "earnings.before": "距离开始赚粮还有 {time}",
    "earnings.working": "今天已经赚到 {money}",
    "earnings.done": "今天收工：{money}",
    "goal.progress": "{name} {money}",
    "event.saved": "{name} 已保存",
    "event.reminderDone": "{name}提醒已完成，获得 10 积分",
    "event.pending": "{name}会在 {time} 提醒你",
    "event.ready": "{name}已到时间，小目标完成后积分到账",
    "event.short": "{name}已提醒，小目标还差 {money}",
    "event.toastAward": "{name} 到时间了，小目标已完成，积分 +10",
    "event.toastRest": "{name} 到时间了，记得休息一下",
    "toast.needImage": "请上传宠物照片",
    "toast.cutout": "正在抠出宠物外形",
    "toast.imageFailed": "照片读取失败，请换一张再试",
    "unit.day": "天"
  },
  en: {
    "meta.title": "Work Buddy",
    "label.startTime": "Start",
    "label.endTime": "End",
    "label.hourlyRate": "Hourly",
    "label.reminderTime": "Time",
    "label.reminderContent": "Reminder",
    "label.cameraUrl": "Camera URL",
    "label.goalName": "Wish item",
    "label.goalPrice": "Goal price",
    "placeholder.cameraUrl": "rtsp:// or https:// home camera URL",
    "placeholder.petName": "Blank shows Pet",
    "button.save": "Save",
    "button.openCamera": "Open camera",
    "button.closeCamera": "Close camera",
    "button.capture": "Capture",
    "button.connectPreview": "Preview link",
    "button.screenshot": "Shot",
    "button.talk": "Talk",
    "button.feed": "Feed",
    "button.cancel": "Cancel",
    "button.confirmAdd": "Add pet",
    "button.effectsOn": "Stop earning",
    "button.effectsOff": "Start earning",
    "nav.home": "Home",
    "nav.camera": "Camera",
    "nav.profile": "Me",
    "hero.title": "Earn with {pet}",
    "pet.defaultCat": "Kitten",
    "pet.fallbackName": "Pet",
    "pet.add": "Add",
    "pet.delete": "Delete",
    "pet.deleteLabel": "Delete {pet}",
    "profile.eyebrow": "Profile",
    "profile.title": "Work income book",
    "profile.name": "My pet",
    "profile.copy": "Upload a photo and choose your earning buddy.",
    "profile.avatar": "Pet",
    "profile.myPets": "My pet",
    "profile.petLibrary": "Pet library",
    "stats.today": "Today",
    "stats.total": "Total",
    "stats.goal": "Goal",
    "stats.days": "Days",
    "stats.points": "Points",
    "camera.eyebrow": "Home live",
    "camera.title": "Check on your pet",
    "camera.stateOff": "Camera is off",
    "camera.stateOn": "Camera is on with local preview",
    "camera.stateUnsupported": "Camera is not supported here",
    "camera.stateDenied": "Could not open camera. Please check browser permission.",
    "camera.stateClosing": "Camera closed",
    "camera.stateCaptured": "Photo captured. It stays only on this page.",
    "camera.stateUrlConnected": "Connected: living room camera preview",
    "camera.stateUrlMissing": "Please enter a camera URL",
    "camera.fileHint": "If opened as a file, the browser may block camera access. Test with localhost or HTTPS.",
    "camera.photoEyebrow": "Local preview",
    "camera.photoTitle": "Latest capture",
    "modal.addPetTitle": "Add my pet",
    "modal.cutoutNote": "Pet cutout is ready. Confirm to save it to My Pets.",
    "modal.petName": "Pet name (optional)",
    "status.calculating": "Calculating",
    "status.before": "Not started",
    "status.working": "Working",
    "status.done": "Off work",
    "earnings.before": "Earning starts in {time}",
    "earnings.working": "Earned today {money}",
    "earnings.done": "Finished today: {money}",
    "goal.progress": "{name} {money}",
    "event.saved": "{name} saved",
    "event.reminderDone": "{name} reminder completed, +10 points",
    "event.pending": "{name} will remind you at {time}",
    "event.ready": "{name} is due. Points arrive after the goal is done",
    "event.short": "{name} reminded. {money} left for the goal",
    "event.toastAward": "{name} is due. Goal completed, +10 points",
    "event.toastRest": "{name} is due. Take a small break",
    "toast.needImage": "Please upload a pet photo",
    "toast.cutout": "Cutting out your pet",
    "toast.imageFailed": "Could not read this photo. Try another one.",
    "unit.day": "days"
  }
};

const els = {
  countdown: document.querySelector("#countdown"),
  status: document.querySelector("#work-status"),
  earningsLine: document.querySelector("#earnings-line"),
  startTime: document.querySelector("#start-time"),
  endTime: document.querySelector("#end-time"),
  hourlyRate: document.querySelector("#hourly-rate"),
  homePetImage: document.querySelector("#home-pet-image"),
  homePetEmoji: document.querySelector("#home-pet-emoji"),
  heroTitle: document.querySelector("#hero-title"),
  todayEarned: document.querySelector("#today-earned"),
  totalEarned: document.querySelector("#total-earned"),
  goalEarned: document.querySelector("#goal-earned"),
  pointsEarned: document.querySelector("#points-earned"),
  workDays: document.querySelector("#work-days"),
  goalName: document.querySelector("#goal-name"),
  goalPrice: document.querySelector("#goal-price"),
  goalProgress: document.querySelector("#goal-progress"),
  goalProgressText: document.querySelector("#goal-progress-text"),
  goalProgressLabel: document.querySelector("#goal-progress-label"),
  homeGoalProgress: document.querySelector("#home-goal-progress"),
  homeGoalProgressText: document.querySelector("#home-goal-progress-text"),
  homeGoalProgressLabel: document.querySelector("#home-goal-progress-label"),
  eventName: document.querySelector("#event-name"),
  eventTime: document.querySelector("#event-time"),
  eventStatus: document.querySelector("#event-status"),
  saveEvent: document.querySelector("#save-event"),
  toggleEffects: document.querySelector("#toggle-effects"),
  reminderToast: document.querySelector("#reminder-toast"),
  petGrid: document.querySelector("#pet-grid"),
  petUpload: document.querySelector("#pet-upload"),
  petModal: document.querySelector("#pet-modal"),
  petPreview: document.querySelector("#pet-preview"),
  petUploadName: document.querySelector("#pet-upload-name"),
  confirmPetUpload: document.querySelector("#confirm-pet-upload"),
  cancelPetUpload: document.querySelector("#cancel-pet-upload"),
  profileName: document.querySelector("#profile-name"),
  profileCopy: document.querySelector("#profile-copy"),
  profileAvatar: document.querySelector("#profile-avatar"),
  cameraPet: document.querySelector("#camera-pet"),
  cameraView: document.querySelector("#camera-view"),
  cameraState: document.querySelector("#camera-state"),
  cameraUrl: document.querySelector("#camera-url"),
  languageToggle: document.querySelector("#language-toggle"),
  openCamera: document.querySelector("#open-camera"),
  closeCamera: document.querySelector("#close-camera"),
  capturePhoto: document.querySelector("#capture-photo"),
  cameraVideo: document.querySelector("#camera-video"),
  cameraCanvas: document.querySelector("#camera-canvas"),
  photoPreview: document.querySelector("#photo-preview"),
  photoPreviewCard: document.querySelector("#photo-preview-card")
};

let state = loadState();
let currentLang = localStorage.getItem("petWorkLang") === "en" ? "en" : "zh";
let todayEarned = 0;
let cameraStream = null;
const coinParticles = [];
const moneyTypes = [
  { label: "金币", className: "coin-gold", src: "./assets/money-coin-cutout.png", radius: 96 },
  { label: "元宝", className: "coin-ingot", src: "./assets/money-ingot-cutout.png", radius: 112 },
  { label: "钱", className: "coin-bill", src: "./assets/money-bill-cutout.png", radius: 120 }
];
const defaultPets = [
  { id: "cat", nameKey: "pet.defaultCat", image: "./assets/cat-cutout.png" }
];
let moneyAnimationStarted = false;
let fountainCarry = 0;
let lastMoneyFrame = 0;
let activeScreen = "countdown";
let pendingPetImage = "";

function t(key, params = {}) {
  const dictionary = translations[currentLang] || translations.zh;
  const template = dictionary[key] || translations.zh[key] || key;
  return Object.entries(params).reduce((text, [name, value]) => {
    return text.replaceAll(`{${name}}`, String(value));
  }, template);
}

function applyTranslations() {
  document.documentElement.lang = currentLang === "en" ? "en" : "zh-CN";
  document.title = t("meta.title");
  els.languageToggle.textContent = currentLang === "en" ? "中文 / EN" : "中 / EN";
  document.querySelectorAll("[data-i18n]").forEach((node) => {
    node.textContent = t(node.dataset.i18n);
  });
  document.querySelectorAll("[data-i18n-placeholder]").forEach((node) => {
    node.setAttribute("placeholder", t(node.dataset.i18nPlaceholder));
  });
}

function localDateKey(date = new Date()) {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");
  return `${year}-${month}-${day}`;
}

function loadState() {
  const saved = localStorage.getItem("petWorkApp");
  if (!saved) return { ...defaults };
  try {
    const parsed = JSON.parse(saved);
    if (!parsed.goalPrice && parsed.foodPrice) parsed.goalPrice = parsed.foodPrice;
    const merged = { ...defaults, ...parsed };
    const ids = new Set([defaults.activePet, ...((merged.customPets || []).map((pet) => pet.id))]);
    if (!ids.has(merged.activePet)) merged.activePet = defaults.activePet;
    return merged;
  } catch {
    return { ...defaults };
  }
}

function saveState() {
  localStorage.setItem("petWorkApp", JSON.stringify(state));
}

function getAllPets() {
  return [...defaultPets, ...(state.customPets || [])];
}

function getActivePet() {
  return getAllPets().find((pet) => pet.id === state.activePet) || defaultPets[0];
}

function getPetDisplayName(pet) {
  if (!pet) return t("pet.fallbackName");
  return pet.name || (pet.nameKey ? t(pet.nameKey) : t("pet.fallbackName"));
}

function renderPetGrid() {
  const petCards = getAllPets().map((pet) => {
    const displayName = getPetDisplayName(pet);
    const isCustom = (state.customPets || []).some((customPet) => customPet.id === pet.id);
    const visual = pet.image
      ? `<img src="${pet.image}" alt="${escapeHtml(displayName)}" />`
      : `<span class="pet-emoji" aria-hidden="true">${pet.emoji}</span>`;
    const deleteButton = isCustom
      ? `<button class="pet-delete" type="button" data-delete-pet="${pet.id}" aria-label="${escapeHtml(t("pet.deleteLabel", { pet: displayName }))}" title="${escapeHtml(t("pet.delete"))}">×</button>`
      : "";
    return `
      <div class="pet-option ${pet.id === state.activePet ? "selected" : ""}">
        <button class="pet-select" type="button" data-pet="${pet.id}">
          ${visual}
          <span>${escapeHtml(displayName)}</span>
        </button>
        ${deleteButton}
      </div>
    `;
  }).join("");

  els.petGrid.innerHTML = `${petCards}
    <button class="pet-option add-pet" type="button" data-add-pet="true">
      <span class="pet-plus">+</span>
      <span>${t("pet.add")}</span>
    </button>
  `;
}

function hydrateInputs() {
  els.startTime.value = state.startTime;
  els.endTime.value = state.endTime;
  els.hourlyRate.value = state.hourlyRate;
  els.goalName.value = state.goalName;
  els.goalPrice.value = state.goalPrice;
  els.eventName.value = state.eventName;
  els.eventTime.value = state.eventTime;
  renderPetGrid();
  updateEffectsButton();
}

function minutesFromTime(value) {
  const [hours, minutes] = value.split(":").map(Number);
  return hours * 60 + minutes;
}

function getWorkWindow(now = new Date()) {
  const start = new Date(now);
  const end = new Date(now);
  const startMinutes = minutesFromTime(state.startTime);
  const endMinutes = minutesFromTime(state.endTime);

  start.setHours(Math.floor(startMinutes / 60), startMinutes % 60, 0, 0);
  end.setHours(Math.floor(endMinutes / 60), endMinutes % 60, 0, 0);
  if (end <= start) end.setDate(end.getDate() + 1);
  return { start, end };
}

function getWorkProgress(now = new Date()) {
  const { start, end } = getWorkWindow(now);
  if (now <= start) return 0.15;
  if (now >= end) return 1;
  return Math.min(1, Math.max(0.15, (now - start) / (end - start)));
}

function getNearEndIntensity(now = new Date()) {
  const progress = getWorkProgress(now);
  return Math.max(0, Math.min(1, (progress - 0.82) / 0.18));
}

function shouldSprayMoney() {
  return state.effectsEnabled && activeScreen === "countdown";
}

function updateEffectsButton() {
  els.toggleEffects.textContent = state.effectsEnabled ? t("button.effectsOn") : t("button.effectsOff");
}

function clearMoneyParticles() {
  while (coinParticles.length) {
    const particle = coinParticles.pop();
    particle.el.remove();
  }
  fountainCarry = 0;
}

function formatMoney(value) {
  return `¥${Number(value || 0).toFixed(2)}`;
}

function formatDuration(ms) {
  const totalSeconds = Math.max(0, Math.floor(ms / 1000));
  const hours = String(Math.floor(totalSeconds / 3600)).padStart(2, "0");
  const minutes = String(Math.floor((totalSeconds % 3600) / 60)).padStart(2, "0");
  const seconds = String(totalSeconds % 60).padStart(2, "0");
  return `${hours}:${minutes}:${seconds}`;
}

function escapeHtml(value) {
  return String(value || "")
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;");
}

function loadImageFromFile(file) {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.addEventListener("error", reject);
    reader.addEventListener("load", () => {
      const source = String(reader.result || "");
      const image = new Image();
      image.addEventListener("error", reject);
      image.addEventListener("load", () => resolve(image));
      image.src = source;
    });
    reader.readAsDataURL(file);
  });
}

function colorDistance(data, index, color) {
  const r = data[index] - color.r;
  const g = data[index + 1] - color.g;
  const b = data[index + 2] - color.b;
  return Math.sqrt(r * r * 0.9 + g * g + b * b * 0.9);
}

function averageBlock(data, width, height, xStart, yStart, blockWidth, blockHeight) {
  let r = 0;
  let g = 0;
  let b = 0;
  let count = 0;
  const xEnd = Math.min(width, xStart + blockWidth);
  const yEnd = Math.min(height, yStart + blockHeight);
  for (let y = Math.max(0, yStart); y < yEnd; y += 2) {
    for (let x = Math.max(0, xStart); x < xEnd; x += 2) {
      const index = (y * width + x) * 4;
      r += data[index];
      g += data[index + 1];
      b += data[index + 2];
      count += 1;
    }
  }
  return { r: r / count, g: g / count, b: b / count };
}

function removePetBackground(canvas) {
  const context = canvas.getContext("2d", { willReadFrequently: true });
  const width = canvas.width;
  const height = canvas.height;
  const imageData = context.getImageData(0, 0, width, height);
  const data = imageData.data;
  const cornerSize = Math.max(8, Math.round(Math.min(width, height) * 0.12));
  const bgColors = [
    averageBlock(data, width, height, 0, 0, cornerSize, cornerSize),
    averageBlock(data, width, height, width - cornerSize, 0, cornerSize, cornerSize),
    averageBlock(data, width, height, 0, height - cornerSize, cornerSize, cornerSize),
    averageBlock(data, width, height, width - cornerSize, height - cornerSize, cornerSize, cornerSize)
  ];
  const bgSpread = Math.max(
    ...bgColors.flatMap((color, index) => bgColors.slice(index + 1).map((other) => {
      const dr = color.r - other.r;
      const dg = color.g - other.g;
      const db = color.b - other.b;
      return Math.sqrt(dr * dr + dg * dg + db * db);
    }))
  );
  const threshold = Math.min(92, Math.max(42, 46 + bgSpread * 0.22));
  const mask = new Uint8Array(width * height);
  const queue = new Int32Array(width * height);
  let head = 0;
  let tail = 0;

  const isBackground = (pixel) => {
    const index = pixel * 4;
    const max = Math.max(data[index], data[index + 1], data[index + 2]);
    const min = Math.min(data[index], data[index + 1], data[index + 2]);
    const saturation = max - min;
    const closeToCorner = bgColors.some((color) => colorDistance(data, index, color) < threshold);
    const paleEdgeTone = max > 216 && saturation < 36 && bgColors.some((color) => Math.max(color.r, color.g, color.b) > 206);
    return closeToCorner || paleEdgeTone;
  };

  const push = (pixel) => {
    if (pixel < 0 || pixel >= mask.length || mask[pixel] || !isBackground(pixel)) return;
    mask[pixel] = 1;
    queue[tail] = pixel;
    tail += 1;
  };

  for (let x = 0; x < width; x += 1) {
    push(x);
    push((height - 1) * width + x);
  }
  for (let y = 0; y < height; y += 1) {
    push(y * width);
    push(y * width + width - 1);
  }

  while (head < tail) {
    const pixel = queue[head];
    head += 1;
    const x = pixel % width;
    if (x > 0) push(pixel - 1);
    if (x < width - 1) push(pixel + 1);
    if (pixel >= width) push(pixel - width);
    if (pixel < width * (height - 1)) push(pixel + width);
  }

  let minX = width;
  let minY = height;
  let maxX = 0;
  let maxY = 0;
  for (let y = 0; y < height; y += 1) {
    for (let x = 0; x < width; x += 1) {
      const pixel = y * width + x;
      const index = pixel * 4;
      if (mask[pixel]) {
        data[index + 3] = 0;
        continue;
      }
      const touchesBackground =
        x === 0 || y === 0 || x === width - 1 || y === height - 1 ||
        mask[pixel - 1] || mask[pixel + 1] || mask[pixel - width] || mask[pixel + width];
      if (touchesBackground) data[index + 3] = 218;
      minX = Math.min(minX, x);
      minY = Math.min(minY, y);
      maxX = Math.max(maxX, x);
      maxY = Math.max(maxY, y);
    }
  }
  context.putImageData(imageData, 0, 0);

  const visibleWidth = maxX - minX + 1;
  const visibleHeight = maxY - minY + 1;
  if (visibleWidth < width * 0.12 || visibleHeight < height * 0.12) {
    return canvas;
  }

  const padding = Math.round(Math.max(14, Math.min(44, Math.max(visibleWidth, visibleHeight) * 0.08)));
  const cropX = Math.max(0, minX - padding);
  const cropY = Math.max(0, minY - padding);
  const cropWidth = Math.min(width - cropX, visibleWidth + padding * 2);
  const cropHeight = Math.min(height - cropY, visibleHeight + padding * 2);
  const output = document.createElement("canvas");
  output.width = cropWidth;
  output.height = cropHeight;
  output.getContext("2d").drawImage(canvas, cropX, cropY, cropWidth, cropHeight, 0, 0, cropWidth, cropHeight);
  return output;
}

async function readPetImage(file) {
  const image = await loadImageFromFile(file);
  const maxSize = 900;
  const scale = Math.min(1, maxSize / Math.max(image.width, image.height));
  const width = Math.max(1, Math.round(image.width * scale));
  const height = Math.max(1, Math.round(image.height * scale));
  const canvas = document.createElement("canvas");
  const context = canvas.getContext("2d");
  canvas.width = width;
  canvas.height = height;
  context.drawImage(image, 0, 0, width, height);
  return removePetBackground(canvas).toDataURL("image/png");
}

function calculateTodayEarned(now = new Date()) {
  const { start, end } = getWorkWindow(now);
  const hourly = Number(state.hourlyRate) || 0;
  if (now <= start) return 0;
  const workedMs = Math.min(now, end) - start;
  return Math.max(0, (workedMs / 3600000) * hourly);
}

function getDisplayedTotal(now = new Date()) {
  const today = localDateKey(now);
  const pendingToday = state.lastSavedDate === today ? 0 : todayEarned;
  return Number(state.totalEarned || 0) + pendingToday;
}

function isEventDue(now = new Date()) {
  const eventMinutes = minutesFromTime(state.eventTime || defaults.eventTime);
  const currentMinutes = now.getHours() * 60 + now.getMinutes();
  return currentMinutes >= eventMinutes;
}

function checkEventReward(now = new Date()) {
  const goalPrice = Math.max(1, Number(state.goalPrice) || defaults.goalPrice);
  const total = getDisplayedTotal(now);
  const progress = total / goalPrice;
  const awardKey = `${localDateKey(now)}-${state.eventName}-${state.eventTime}-${state.goalName}-${goalPrice}`;
  const reminderKey = `${localDateKey(now)}-${state.eventName}-${state.eventTime}`;

  if (!isEventDue(now)) return;
  if (state.eventRemindedKey !== reminderKey) {
    state.eventRemindedKey = reminderKey;
    showReminder(progress >= 1
      ? t("event.toastAward", { name: state.eventName })
      : t("event.toastRest", { name: state.eventName }));
  }
  if (state.eventAwardedKey === awardKey) return;
  if (progress < 1) {
    saveState();
    return;
  }

  state.points = Number(state.points || 0) + 10;
  state.eventAwardedKey = awardKey;
  saveState();
  burstCoins(8, true);
}

function tick() {
  const now = new Date();
  const { start, end } = getWorkWindow(now);
  todayEarned = calculateTodayEarned(now);

  if (now < start) {
    els.status.textContent = t("status.before");
    els.countdown.textContent = formatDuration(start - now);
    els.earningsLine.textContent = t("earnings.before", { time: formatDuration(start - now) });
  } else if (now <= end) {
    els.status.textContent = t("status.working");
    els.countdown.textContent = formatDuration(end - now);
    els.earningsLine.textContent = t("earnings.working", { money: formatMoney(todayEarned) });
  } else {
    els.status.textContent = t("status.done");
    els.countdown.textContent = "00:00:00";
    els.earningsLine.textContent = t("earnings.done", { money: formatMoney(todayEarned) });
    rollDailyStats(now);
  }

  checkEventReward(now);
  updatePetCopy();
  updateStats();
}

function rollDailyStats(now) {
  const today = localDateKey(now);
  if (state.lastSavedDate === today) return;
  state.totalEarned = Number(state.totalEarned || 0) + todayEarned;
  state.lastSavedDate = today;
  state.workDays = Number(state.workDays || 1) + 1;
  saveState();
}

function updatePetCopy() {
  const pet = getActivePet();
  const petName = getPetDisplayName(pet);
  els.heroTitle.textContent = t("hero.title", { pet: petName });
  if (pet.image) {
    els.homePetImage.src = pet.image;
    els.homePetImage.alt = petName;
    els.homePetImage.hidden = false;
    els.homePetEmoji.hidden = true;
  } else {
    els.homePetImage.hidden = true;
    els.homePetImage.alt = petName;
    els.homePetEmoji.hidden = false;
    els.homePetEmoji.textContent = pet.emoji || "🐾";
  }
  els.profileName.textContent = t("profile.name");
  els.profileCopy.textContent = t("profile.copy");
  els.profileAvatar.textContent = t("profile.avatar");
}

function updateStats() {
  const now = new Date();
  const total = getDisplayedTotal(now);
  const goalPrice = Math.max(1, Number(state.goalPrice) || defaults.goalPrice);
  const rawProgress = total / goalPrice;
  const progress = Math.min(100, Math.round(rawProgress * 100));
  const awardKey = `${localDateKey(now)}-${state.eventName}-${state.eventTime}-${state.goalName}-${goalPrice}`;
  const eventDue = isEventDue(now);

  els.todayEarned.textContent = formatMoney(todayEarned);
  els.totalEarned.textContent = formatMoney(total);
  els.goalEarned.textContent = `${progress}%`;
  els.workDays.textContent = `${Number(state.workDays) || 1} ${t("unit.day")}`;
  els.pointsEarned.textContent = `${Number(state.points) || 0}`;
  els.goalProgress.style.width = `${progress}%`;
  els.goalProgressText.textContent = `${progress}%`;
  els.goalProgressLabel.textContent = t("goal.progress", { name: state.goalName || defaults.goalName, money: formatMoney(goalPrice) });
  els.homeGoalProgress.style.width = `${progress}%`;
  els.homeGoalProgressText.textContent = `${progress}%`;
  els.homeGoalProgressLabel.textContent = t("goal.progress", { name: state.goalName || defaults.goalName, money: formatMoney(goalPrice) });

  if (state.eventAwardedKey === awardKey) {
    els.eventStatus.textContent = t("event.reminderDone", { name: state.eventName });
  } else if (!eventDue) {
    els.eventStatus.textContent = t("event.pending", { name: state.eventName, time: state.eventTime });
  } else if (progress >= 100) {
    els.eventStatus.textContent = t("event.ready", { name: state.eventName });
  } else {
    els.eventStatus.textContent = t("event.short", { name: state.eventName, money: formatMoney(Math.max(0, goalPrice - total)) });
  }
}

function showReminder(message) {
  els.reminderToast.textContent = message;
  els.reminderToast.classList.add("show");
  window.clearTimeout(showReminder.timer);
  showReminder.timer = window.setTimeout(() => {
    els.reminderToast.classList.remove("show");
  }, 4200);
}

function getParticleLimit() {
  const nearEnd = getNearEndIntensity();
  return Math.round(6 + nearEnd * 3.3);
}

function burstCoins(count = 7, force = false, mode = "fountain") {
  if (!shouldSprayMoney()) return;
  const layer = document.querySelector("#coin-layer");
  for (let i = 0; i < count; i += 1) {
    if (!force && coinParticles.length > getParticleLimit()) return;
    const type = moneyTypes[Math.floor(Math.random() * moneyTypes.length)];
    const coin = document.createElement("span");
    coin.className = `coin ${type.className}`;
    coin.style.backgroundImage = `url("${type.src}")`;
    coin.setAttribute("aria-label", type.label);
    layer.appendChild(coin);

    const rect = layer.getBoundingClientRect();
    const progress = getWorkProgress();
    const nozzle = mode === "burst" ? 0.5 + (Math.random() - 0.5) * 0.76 : 0.5 + (Math.random() - 0.5) * (0.48 + progress * 0.5);
    const plume = nozzle - 0.5;
    const burstBoost = mode === "burst" ? 1.08 : 1;
    const scale = 0.82 + Math.random() * 0.58;
    coinParticles.push({
      el: coin,
      x: rect.width * nozzle,
      y: rect.height - type.radius * 0.45 - Math.random() * 24,
      vx: plume * (1.35 + progress * 1.25) + (Math.random() - 0.5) * 0.22,
      vy: (-2.55 - Math.random() * (0.9 + progress * 0.7)) * burstBoost,
      radius: type.radius,
      rotation: Math.random() * 360,
      spin: (Math.random() - 0.5) * (0.35 + progress * 0.4),
      scale,
      life: 0,
      maxLife: 720 + progress * 220 + Math.random() * 160
    });
  }
}

function spawnFountainByProgress(deltaMs) {
  if (!shouldSprayMoney()) return;
  const nearEnd = getNearEndIntensity();
  const perSecond = 1 + nearEnd * 0.5;
  fountainCarry += (perSecond * deltaMs) / 1000;

  if (fountainCarry < 1) return;
  const count = Math.min(5, Math.floor(fountainCarry));
  fountainCarry -= count;
  burstCoins(count);
}

function seedMoneyField(count = 27) {
  if (!shouldSprayMoney()) return;
  const layer = document.querySelector("#coin-layer");
  const rect = layer.getBoundingClientRect();
  for (let i = 0; i < count; i += 1) {
    const type = moneyTypes[Math.floor(Math.random() * moneyTypes.length)];
    const coin = document.createElement("span");
    coin.className = `coin ${type.className}`;
    coin.style.backgroundImage = `url("${type.src}")`;
    coin.setAttribute("aria-label", type.label);
    layer.appendChild(coin);
    coinParticles.push({
      el: coin,
      x: Math.random() * rect.width,
      y: Math.random() * rect.height,
      vx: (Math.random() - 0.5) * 2.2,
      vy: -1.2 - Math.random() * 2.4,
      radius: type.radius,
      rotation: Math.random() * 360,
      spin: (Math.random() - 0.5) * 5,
      scale: 0.78 + Math.random() * 0.58,
      life: Math.random() * 120,
      maxLife: 320 + Math.random() * 160
    });
  }
}

function animateMoney(timestamp = 0) {
  const layer = document.querySelector("#coin-layer");
  const rect = layer.getBoundingClientRect();
  const deltaMs = lastMoneyFrame ? Math.min(50, timestamp - lastMoneyFrame) : 16;
  lastMoneyFrame = timestamp;
  spawnFountainByProgress(deltaMs);

  for (let i = coinParticles.length - 1; i >= 0; i -= 1) {
    const p = coinParticles[i];
    p.life += 1;
    p.vy *= 0.998;
    p.vx *= 0.997;
    p.x += p.vx;
    p.y += p.vy;
    p.rotation += p.spin;

    if (p.x < p.radius) {
      p.x = p.radius;
      p.vx = Math.abs(p.vx) * 0.82;
    }
    if (p.x > rect.width - p.radius) {
      p.x = rect.width - p.radius;
      p.vx = -Math.abs(p.vx) * 0.82;
    }
    if (p.y > rect.height + 80) {
      p.el.remove();
      coinParticles.splice(i, 1);
      continue;
    }

    const fadeIn = Math.min(1, p.life / 18);
    const fadeOut = Math.max(0, 1 - Math.max(0, p.life - p.maxLife * 0.42) / (p.maxLife * 0.58));
    p.el.style.transform = `translate3d(${p.x - p.radius}px, ${p.y - p.radius}px, 0) rotate(${p.rotation}deg) scale(${p.scale})`;
    p.el.style.opacity = String(Math.min(fadeIn, fadeOut));

    if (p.life > p.maxLife || p.y < -100) {
      p.el.remove();
      coinParticles.splice(i, 1);
    }
  }

  requestAnimationFrame(animateMoney);
}

function startMoneyFountain() {
  if (moneyAnimationStarted) return;
  moneyAnimationStarted = true;
  requestAnimationFrame(animateMoney);
}

function cameraFileHint() {
  return window.location.protocol === "file:" ? ` ${t("camera.fileHint")}` : "";
}

function setCameraStatus(key, params = {}) {
  const needsHint = key === "camera.stateUnsupported" || key === "camera.stateDenied";
  els.cameraState.textContent = `${t(key, params)}${needsHint ? cameraFileHint() : ""}`;
}

function stopCamera(showMessage = true) {
  if (cameraStream) {
    cameraStream.getTracks().forEach((track) => track.stop());
  }
  cameraStream = null;
  els.cameraVideo.pause();
  els.cameraVideo.srcObject = null;
  els.cameraView.classList.remove("connected");
  if (showMessage) setCameraStatus("camera.stateClosing");
}

async function openCamera() {
  if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) {
    setCameraStatus("camera.stateUnsupported");
    return;
  }
  stopCamera(false);

  try {
    try {
      cameraStream = await navigator.mediaDevices.getUserMedia({
        video: { facingMode: { ideal: "environment" } },
        audio: false
      });
    } catch {
      cameraStream = await navigator.mediaDevices.getUserMedia({ video: true, audio: false });
    }
    els.cameraVideo.srcObject = cameraStream;
    await els.cameraVideo.play();
    els.cameraView.classList.add("connected");
    setCameraStatus("camera.stateOn");
  } catch {
    stopCamera(false);
    setCameraStatus("camera.stateDenied");
  }
}

function captureCameraPhoto() {
  if (!cameraStream || !els.cameraVideo.videoWidth) {
    setCameraStatus("camera.stateOff");
    return;
  }
  const canvas = els.cameraCanvas;
  const context = canvas.getContext("2d");
  canvas.width = els.cameraVideo.videoWidth;
  canvas.height = els.cameraVideo.videoHeight;
  context.drawImage(els.cameraVideo, 0, 0, canvas.width, canvas.height);
  els.photoPreview.src = canvas.toDataURL("image/png");
  els.photoPreviewCard.hidden = false;
  setCameraStatus("camera.stateCaptured");
}

function refreshLanguage() {
  applyTranslations();
  renderPetGrid();
  updateEffectsButton();
  updatePetCopy();
  updateStats();
  if (cameraStream) {
    setCameraStatus("camera.stateOn");
  } else {
    setCameraStatus("camera.stateOff");
  }
}

function bindEvents() {
  document.querySelectorAll(".tab").forEach((tab) => {
    tab.addEventListener("click", () => {
      const target = tab.dataset.target;
      activeScreen = target;
      document.querySelectorAll(".tab").forEach((item) => item.classList.toggle("active", item === tab));
      document.querySelectorAll(".screen").forEach((screen) => {
        screen.classList.toggle("active", screen.dataset.screen === target);
      });
      if (target !== "camera") stopCamera(false);
      if (target !== "countdown") clearMoneyParticles();
      if (target === "countdown" && state.effectsEnabled) burstCoins(1, true, "fountain");
    });
  });

  els.languageToggle.addEventListener("click", () => {
    currentLang = currentLang === "zh" ? "en" : "zh";
    localStorage.setItem("petWorkLang", currentLang);
    refreshLanguage();
    tick();
  });

  [["startTime", "start-time"], ["endTime", "end-time"], ["hourlyRate", "hourly-rate"], ["goalName", "goal-name"], ["goalPrice", "goal-price"], ["eventName", "event-name"], ["eventTime", "event-time"]].forEach(([key, id]) => {
    document.querySelector(`#${id}`).addEventListener("input", (event) => {
      state[key] = event.target.value;
      if (["goalName", "goalPrice", "eventName", "eventTime"].includes(key)) {
        state.eventAwardedKey = "";
        state.eventRemindedKey = "";
      }
      saveState();
      tick();
    });
  });

  els.saveEvent.addEventListener("click", () => {
    state.eventAwardedKey = "";
    state.eventRemindedKey = "";
    saveState();
    tick();
    showReminder(t("event.saved", { name: state.eventName || defaults.eventName }));
  });

  els.toggleEffects.addEventListener("click", () => {
    state.effectsEnabled = !state.effectsEnabled;
    saveState();
    updateEffectsButton();
    if (!state.effectsEnabled) clearMoneyParticles();
  });

  els.petGrid.addEventListener("click", (event) => {
    const deleteButton = event.target.closest("[data-delete-pet]");
    if (deleteButton) {
      const petId = deleteButton.dataset.deletePet;
      state.customPets = (state.customPets || []).filter((pet) => pet.id !== petId);
      if (state.activePet === petId) state.activePet = defaults.activePet;
      saveState();
      renderPetGrid();
      updatePetCopy();
      return;
    }

    const button = event.target.closest("[data-pet], [data-add-pet]");
    if (!button) return;
    if (button.dataset.addPet) {
      els.petUpload.click();
      return;
    }
    state.activePet = button.dataset.pet;
    saveState();
    renderPetGrid();
    updatePetCopy();
  });

  els.petUpload.addEventListener("change", async (event) => {
    const file = event.target.files?.[0];
    if (!file) return;
    if (!file.type.startsWith("image/")) {
      showReminder(t("toast.needImage"));
      event.target.value = "";
      return;
    }
    try {
      showReminder(t("toast.cutout"));
      pendingPetImage = await readPetImage(file);
      els.petPreview.src = pendingPetImage;
      els.petUploadName.value = "";
      els.petModal.hidden = false;
    } catch {
      showReminder(t("toast.imageFailed"));
    }
    event.target.value = "";
  });

  els.cancelPetUpload.addEventListener("click", () => {
    pendingPetImage = "";
    els.petModal.hidden = true;
  });

  els.confirmPetUpload.addEventListener("click", () => {
    if (!pendingPetImage) return;
    const name = els.petUploadName.value.trim();
    const pet = {
      id: `custom-${Date.now()}`,
      name,
      image: pendingPetImage
    };
    state.customPets = [...(state.customPets || []), pet];
    state.activePet = pet.id;
    pendingPetImage = "";
    els.petModal.hidden = true;
    saveState();
    renderPetGrid();
    updatePetCopy();
  });

  const triggerBurst = () => {
    const homeCat = document.querySelector(".home-cat");
    homeCat.classList.add("in-countdown");
    window.clearTimeout(triggerBurst.timer);
    triggerBurst.timer = window.setTimeout(() => homeCat.classList.remove("in-countdown"), 3000);
    if (state.effectsEnabled) burstCoins(13, true, "burst");
  };
  document.querySelector(".home-cat").addEventListener("click", triggerBurst);
  document.querySelector("#reset-stats").addEventListener("click", () => {
    state.totalEarned = 0;
    state.lastSavedDate = "";
    state.workDays = 1;
    state.points = 0;
    state.eventAwardedKey = "";
    state.eventRemindedKey = "";
    saveState();
    tick();
    burstCoins(2, true, "burst");
  });

  els.openCamera.addEventListener("click", openCamera);
  els.closeCamera.addEventListener("click", () => stopCamera(true));
  els.capturePhoto.addEventListener("click", captureCameraPhoto);

  document.querySelector("#connect-button").addEventListener("click", () => {
    const url = els.cameraUrl.value.trim();
    if (url) {
      stopCamera(false);
      setCameraStatus("camera.stateUrlConnected");
    } else {
      setCameraStatus("camera.stateUrlMissing");
    }
  });

  document.querySelector("#camera-toggle").addEventListener("click", () => {
    if (cameraStream) {
      stopCamera(true);
    } else {
      openCamera();
    }
  });
}

applyTranslations();
hydrateInputs();
bindEvents();
tick();
setInterval(tick, 1000);
startMoneyFountain();
