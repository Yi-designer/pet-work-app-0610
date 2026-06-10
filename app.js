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
      y: type.radius * 0.45 + Math.random() * 24,
      vx: plume * (1.35 + progress * 1.25) + (Math.random() - 0.5) * 0.22,
      vy: (2.55 + Math.random() * (0.9 + progress * 0.7)) * burstBoost,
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
      vy: 1.2 + Math.random() * 2.4,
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
    if (p.y < -100) {
      p.el.remove();
      coinParticles.splice(i, 1);
      continue;
    }

    const fadeIn = Math.min(1, p.life / 18);
    const fadeOut = Math.max(0, 1 - Math.max(0, p.life - p.maxLife * 0.42) / (p.maxLife * 0.58));
    p.el.style.transform = `translate3d(${p.x - p.radius}px, ${p.y - p.radius}px, 0) rotate(${p.rotation}deg) scale(${p.scale})`;
    p.el.style.opacity = String(Math.min(fadeIn, fadeOut));

    if (p.life > p.maxLife || p.y > rect.height + 80) {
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
