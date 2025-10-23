const correctCode = "356846432797328"; 
let attempts = 0;

const codeInput = document.getElementById("codeInput");
const audio = document.getElementById("beep");
const successSound = document.getElementById("success");
const failureSound = document.getElementById("failure");

// Allow only digits
codeInput.addEventListener("input", () => {
  codeInput.value = codeInput.value.replace(/\D/g, "");
});

// Function to lock console and stop looping audio
function lockConsole(message, bgColor, textColor = "#ffffff", borderColor = null, glowColor = null, bodyBg = null) {
  const container = document.querySelector('.console-container');
  container.innerHTML = `<h1>${message}</h1>`;

  container.style.setProperty('--container-bg', bgColor);
  container.style.setProperty('--text-color', textColor);
  container.style.setProperty('--border-color', borderColor || 'transparent');
  container.style.setProperty('--glow-color', glowColor || 'transparent');

  if (bodyBg) document.body.style.background = bodyBg;

  document.body.style.pointerEvents = "none"; 
  
  // Stop looping background beep
  audio.pause();
  audio.currentTime = 0;
}

// Verify code logic
function verifyCode() {
  const input = codeInput.value.trim();

  if (input.length !== 15) {
    alert("Koden må være nøyaktig 15 sifre.");
    return;
  }

  attempts++;

  if (input === correctCode) {
    // ✅ SUCCESS
    lockConsole(
      "Dere er langt borte fra Jorden, men livet finner alltid en vei.\nReisen er lang og mørk, men kryokapslene vokter dere.\nLukk øynene, pust rolig, og håp på det beste.\nGratulerer – dere har unnsluppet den største faren … for nå.",
      "#105e00ff",
      "#ffffff",
      "#00ae0fff",
      "#1dad00ff",
      "radial-gradient(circle at center, #087b00ff 0%, #004201ff 80%)"
    );

    // Play success sound
    successSound.currentTime = 0;
    successSound.play();

  } else if (attempts >= 3) {
    // ❌ FAILURE
    lockConsole(
      "VARSEL! SIKKERHETSBRUDD.\nOverstyring mislyktes.\nNedtelling til automatisk destruksjon aktivert.\nMåtte stjernene huske navnet ditt.",
      "rgba(113,0,0,0.8)", 
      "#ffffff",
      "#ff0000ff",
      "#870000ff",
      "radial-gradient(circle at center, #7b0000ff 0%, #420000ff 80%)"
    );

    // Play failure sound
    failureSound.currentTime = 0;
    failureSound.play();

  } else {
    const remaining = 3 - attempts;
    alert(`Feil kode. Forsøk igjen. (${remaining} forsøk gjenstår)`);
  }
}

// Start looping beep on first click (browser autoplay policy)
document.addEventListener('click', () => {
  audio.loop = true;
  audio.play().catch(err => console.log("Autoplay blocked:", err));
}, { once: true });
