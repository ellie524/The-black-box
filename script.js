/* =========================================
   THE GENTLEMAN'S PRIVATE ARCHIVE
   COMPLETE CORRECTED SCRIPT
========================================= */

"use strict";

/* =========================================
   ELEMENTS
========================================= */

const loginScreen = document.getElementById("loginScreen");
const errorScreen = document.getElementById("errorScreen");
const successScreen = document.getElementById("successScreen");
const questionScreen = document.getElementById("questionScreen");
const declarationScreen = document.getElementById("declarationScreen");
const archiveScreen = document.getElementById("archiveScreen");

const hannigramScreen = document.getElementById("hannigramScreen");
const baccaraScreen = document.getElementById("baccaraScreen");
const colourStudyScreen = document.getElementById("colourStudyScreen");
const romanceCourtScreen = document.getElementById("romanceCourtScreen");
const pursuitsScreen = document.getElementById("pursuitsScreen");
const characterBreachScreen = document.getElementById("characterBreachScreen");
const psychScreen = document.getElementById("psychScreen");

const screens = [
  loginScreen,
  errorScreen,
  successScreen,
  questionScreen,
  declarationScreen,
  archiveScreen,
  hannigramScreen,
  baccaraScreen,
  colourStudyScreen,
  romanceCourtScreen,
  pursuitsScreen,
  characterBreachScreen,
  psychScreen
].filter(Boolean);

const loginForm = document.getElementById("loginForm");
const passwordInput = document.getElementById("password");
const tryAgain = document.getElementById("tryAgain");
const enterArchive = document.getElementById("enterArchive");

const yesButton = document.getElementById("yesButton");
const noButton = document.getElementById("noButton");
const answerButtons = document.getElementById("answerButtons");
const proceedArchive = document.getElementById("proceedArchive");

const openHannigramBtn = document.getElementById("openHannigramBtn");
const hannigramBackBtn = document.getElementById("hannigramBackBtn");
const hannigramGallery = document.getElementById("hannigramGallery");
const hannigramDenyBtn = document.getElementById("hannigramDenyBtn");
const hannigramDenialResponse =
  document.getElementById("hannigramDenialResponse");

const openBaccaraBtn = document.getElementById("openBaccaraBtn");
const baccaraBackBtn = document.getElementById("baccaraBackBtn");
const baccaraIntro = document.getElementById("baccaraIntro");
const baccaraPage = document.getElementById("baccaraPage");
const baccaraGallery = document.getElementById("baccaraGallery");

const colourStudyIntro = document.getElementById("colourStudyIntro");
const colourStudyChamber = document.getElementById("colourStudyChamber");
const colourStudyEnding = document.getElementById("colourStudyEnding");

const colourStudyLighting = document.getElementById("colourStudyLighting");
const colourStudyNumber = document.getElementById("colourStudyNumber");
const colourStudyTitle = document.getElementById("colourStudyTitle");
const colourStudyCaption = document.getElementById("colourStudyCaption");
const colourStudyGallery = document.getElementById("colourStudyGallery");

const openColourStudyBtn = document.getElementById("openColourStudyBtn");
const colourStudyBackBtn = document.getElementById("colourStudyBackBtn");
const beginColourStudyBtn = document.getElementById("beginColourStudyBtn");
const previousColourBtn = document.getElementById("previousColourBtn");
const nextColourBtn = document.getElementById("nextColourBtn");
const restartColourStudyBtn = document.getElementById("restartColourStudyBtn");

const openRomanceCourtBtn = document.getElementById("openRomanceCourtBtn");
const romanceCourtBackBtn = document.getElementById("romanceCourtBackBtn");

const romanceEvidenceGallery =
  document.getElementById("romanceEvidenceGallery");

const romanceEvidenceModal =
  document.getElementById("romanceEvidenceModal");

const closeRomanceModal =
  document.getElementById("closeRomanceModal");

const romanceModalImage =
  document.getElementById("romanceModalImage");

const romanceModalTitle =
  document.getElementById("romanceModalTitle");

const romanceModalText =
  document.getElementById("romanceModalText");

const romanceAppealBtn =
  document.getElementById("romanceAppealBtn");

const romanceAppealResponse =
  document.getElementById("romanceAppealResponse");

const openPursuitsBtn = document.getElementById("openPursuitsBtn");
const pursuitsBackBtn = document.getElementById("pursuitsBackBtn");

const pursuitsCollections =
  document.getElementById("pursuitsCollections");

const pursuitsDetails =
  document.getElementById("pursuitsDetails");

const closePursuitsDetails =
  document.getElementById("closePursuitsDetails");

const pursuitsDetailsTitle =
  document.getElementById("pursuitsDetailsTitle");

const pursuitsDetailsSubtitle =
  document.getElementById("pursuitsDetailsSubtitle");

const pursuitsHobbyList =
  document.getElementById("pursuitsHobbyList");

const pursuitsCommentary =
  document.getElementById("pursuitsCommentary");

const openCharacterBreachBtn =
  document.getElementById("openCharacterBreachBtn");

const breachBackBtn = document.getElementById("breachBackBtn");
const breachGallery = document.getElementById("breachGallery");
const breachModal = document.getElementById("breachModal");
const breachModalClose = document.getElementById("breachModalClose");
const breachModalTitle = document.getElementById("breachModalTitle");
const breachModalImage = document.getElementById("breachModalImage");
const breachModalCaption = document.getElementById("breachModalCaption");

const openPsychBtn = document.getElementById("openPsychBtn");
const psychBackBtn = document.getElementById("psychBackBtn");

const psychStart = document.getElementById("psychStart");
const psychQuiz = document.getElementById("psychQuiz");
const psychResult = document.getElementById("psychResult");

const psychBeginBtn = document.getElementById("psychBeginBtn");
const psychRetakeBtn = document.getElementById("psychRetakeBtn");

const psychProgress = document.getElementById("psychProgress");
const psychQuestion = document.getElementById("psychQuestion");
const psychAnswers = document.getElementById("psychAnswers");
const psychCommentary = document.getElementById("psychCommentary");

const psychMeterFill = document.getElementById("psychMeterFill");
const psychMeterValue = document.getElementById("psychMeterValue");
const psychFinalScore = document.getElementById("psychFinalScore");

const musicButton = document.getElementById("musicButton");
const entranceMusic = document.getElementById("entranceMusic");
const archiveMusic = document.getElementById("archiveMusic");

/* =========================================
   MUSIC FILES
========================================= */

const hannigramMusic = new Audio("hannigram/bloodfest.mp3");
const baccaraMusic = new Audio("blackbaccara/mexicandream.mp3");
const colourStudyMusic = new Audio("colourstudy/illusioneperfetta.mp3");
const romanceCourtMusic = new Audio("romancecourt/easylovers.mp3");
const pursuitsMusic = new Audio("pursuits/ladylove.mp3");
const breachMusic = new Audio("characterbreach/characterbreachmusic.mp3");
const psychMusic = new Audio("psychological/sensual.mp3");

const allMusic = [
  entranceMusic,
  archiveMusic,
  hannigramMusic,
  baccaraMusic,
  colourStudyMusic,
  romanceCourtMusic,
  pursuitsMusic,
  breachMusic,
  psychMusic
].filter(Boolean);

hannigramMusic.volume = 0.45;
baccaraMusic.volume = 0.6;
colourStudyMusic.volume = 0.5;
romanceCourtMusic.volume = 0.5;
pursuitsMusic.volume = 0.5;
breachMusic.volume = 0.5;
psychMusic.volume = 0.5;

allMusic.forEach(audio => {
  audio.loop = true;
});

const correctPassword = "I'm infatuated with Enola";

let currentScreen = loginScreen;
let baccaraTimer = null;
let currentColourIndex = 0;
let psychQuestionIndex = 0;
let psychSuspicion = 0;
let psychAdvanceTimer = null;

/* =========================================
   SCREEN NAVIGATION
========================================= */

function showScreen(screen) {
  if (!screen) return;

  if (screen !== baccaraScreen) {
    clearTimeout(baccaraTimer);
    baccaraTimer = null;
  }

  if (screen !== psychScreen) {
    clearTimeout(psychAdvanceTimer);
    psychAdvanceTimer = null;
  }

  screens.forEach(item => {
    item.classList.add("hidden");
    item.style.display = "none";
  });

  screen.classList.remove("hidden");
  screen.style.display = "";

  currentScreen = screen;

  document.body.classList.toggle(
    "archive-mode",
    screen === archiveScreen
  );

  if (screen === archiveScreen) {
    window.scrollTo(0, 0);
  } else {
    screen.scrollTop = 0;
  }
}

function returnToArchive() {
  closeRomanceEvidence();
  closeBreachModal();

  showScreen(archiveScreen);
  playMusic(archiveMusic);
}

/* =========================================
   MUSIC
========================================= */

function stopAllMusic() {
  allMusic.forEach(audio => audio.pause());
}

async function playMusic(audio) {
  if (!audio) return;

  stopAllMusic();

  try {
    await audio.play();

    if (musicButton && currentScreen) {
      musicButton.hidden = true;
    }
  } catch (error) {
    console.warn("Music could not start:", error);

    if (musicButton) {
      musicButton.hidden = false;
    }
  }
}

function musicForCurrentScreen() {
  if (currentScreen === psychScreen) return psychMusic;
  if (currentScreen === characterBreachScreen) return breachMusic;
  if (currentScreen === pursuitsScreen) return pursuitsMusic;
  if (currentScreen === romanceCourtScreen) return romanceCourtMusic;
  if (currentScreen === colourStudyScreen) return colourStudyMusic;
  if (currentScreen === hannigramScreen) return hannigramMusic;
  if (currentScreen === baccaraScreen) return baccaraMusic;
  if (currentScreen === archiveScreen) return archiveMusic;

  return entranceMusic;
}

musicButton?.addEventListener("click", () => {
  playMusic(musicForCurrentScreen());
});

window.addEventListener("load", () => {
  playMusic(entranceMusic);
});

/* START MUSIC ON FIRST TOUCH OR CLICK */

document.addEventListener("pointerdown", function startOnTouch() {
  const music = musicForCurrentScreen();

  if (music && music.paused) {
    playMusic(music);
  }

  document.removeEventListener("pointerdown", startOnTouch);
});

/* START MUSIC ON FIRST KEYBOARD INTERACTION */

document.addEventListener("keydown", function startOnKeyboard() {
  const music = musicForCurrentScreen();

  if (music && music.paused) {
    playMusic(music);
  }

  document.removeEventListener("keydown", startOnKeyboard);
});

/* =========================================
   LOGIN
========================================= */

loginForm?.addEventListener("submit", event => {
  event.preventDefault();

  const enteredPassword = passwordInput.value;

  if (enteredPassword === correctPassword) {
    showScreen(successScreen);
  } else {
    showScreen(errorScreen);
  }
});

tryAgain?.addEventListener("click", () => {
  passwordInput.value = "";
  showScreen(loginScreen);
});

enterArchive?.addEventListener("click", () => {
  showScreen(questionScreen);
});

/* =========================================
   ENOLA QUESTION
========================================= */

function swapButtons() {
  if (!answerButtons || !yesButton || !noButton) return;

  if (answerButtons.firstElementChild === yesButton) {
    answerButtons.insertBefore(noButton, yesButton);
  } else {
    answerButtons.insertBefore(yesButton, noButton);
  }
}

noButton?.addEventListener("mouseenter", event => {
  if (event.pointerType !== "touch") {
    swapButtons();
  }
});

noButton?.addEventListener("pointerdown", event => {
  if (event.pointerType === "touch" || event.pointerType === "pen") {
    event.preventDefault();
    swapButtons();
  }
});

noButton?.addEventListener("focus", swapButtons);

noButton?.addEventListener("click", event => {
  event.preventDefault();
});

yesButton?.addEventListener("click", () => {
  showScreen(declarationScreen);
});

proceedArchive?.addEventListener("click", () => {
  showScreen(archiveScreen);
  playMusic(archiveMusic);
});

/* =========================================
   HANNIGRAM GALLERY
========================================= */

const hannigramJpgs = new Set([13, 19, 22, 23, 32, 33]);

if (hannigramGallery) {
  hannigramGallery.innerHTML = "";

  for (let i = 1; i <= 36; i++) {
    const extension = hannigramJpgs.has(i) ? "jpg" : "gif";

    const card = document.createElement("div");
    card.className = "hannigram-item";

    const image = document.createElement("img");
    image.src = `hannigram/hxw${i}.${extension}`;
    image.alt = `Hannigram exhibit ${i}`;
    image.loading = "lazy";

    const caption = document.createElement("div");
    caption.className = "hannigram-caption";
    caption.textContent =
      `EXHIBIT ${String(i).padStart(2, "0")}`;

    card.appendChild(image);
    card.appendChild(caption);
    hannigramGallery.appendChild(card);
  }
}

function openHannigram() {
  if (hannigramDenyBtn) {
    hannigramDenyBtn.textContent = "I DENY THESE ALLEGATIONS";
    hannigramDenyBtn.disabled = false;
  }

  hannigramDenialResponse?.classList.add("hidden");

  showScreen(hannigramScreen);

  hannigramMusic.currentTime = 0;
  playMusic(hannigramMusic);
}

openHannigramBtn?.addEventListener("click", openHannigram);

hannigramDenyBtn?.addEventListener("click", () => {
  hannigramDenialResponse?.classList.remove("hidden");
  hannigramDenyBtn.textContent = "DENIAL REJECTED";
});

hannigramBackBtn?.addEventListener("click", returnToArchive);

/* =========================================
   BLACK BACCARA GALLERY
========================================= */

const baccaraNotes = {
  6: "Some flowers are beautiful because they're bright. Others are beautiful because they aren't, i dont what that means either i just said it.",
  12: " This particular rose does suite you rather well. Elegant, mysterious, and unnecessarily dramatic.",
  18: "I wonder if you're surprised, Adrikins. I do hope so. Hehehe."
};

if (baccaraGallery) {
  baccaraGallery.innerHTML = "";

  for (let i = 1; i <= 21; i++) {
    const card = document.createElement("div");
    card.className = "baccara-item";

    const image = document.createElement("img");
    image.src = `blackbaccara/rose${i}.jpg`;
    image.alt = `Black Baccara rose ${i}`;
    image.loading = "lazy";

    card.appendChild(image);
    baccaraGallery.appendChild(card);

    if (baccaraNotes[i]) {
      const note = document.createElement("div");
      note.className = "baccara-note";
      note.textContent = baccaraNotes[i];
      baccaraGallery.appendChild(note);
    }
  }
}

/* =========================================
   BLACK BACCARA INTRO
========================================= */

function showBaccaraPage() {
  clearTimeout(baccaraTimer);
  baccaraTimer = null;

  if (baccaraIntro) {
    baccaraIntro.classList.add("hidden");
    baccaraIntro.style.display = "none";
  }

  if (baccaraPage) {
    baccaraPage.classList.remove("hidden");
    baccaraPage.style.display = "block";
  }

  if (baccaraScreen) {
    baccaraScreen.scrollTop = 0;
  }
}

function openBaccara() {
  clearTimeout(baccaraTimer);

  showScreen(baccaraScreen);

  baccaraPage.classList.add("hidden");
  baccaraPage.style.display = "none";

  baccaraIntro.classList.remove("hidden");
  baccaraIntro.style.display = "";

  const cinematic =
    baccaraIntro.querySelector(".baccara-cinematic");

  if (cinematic) {
    cinematic.style.display = "none";
    void cinematic.offsetWidth;
    cinematic.style.display = "";
  }

  baccaraMusic.currentTime = 0;
  playMusic(baccaraMusic);

  baccaraTimer = setTimeout(showBaccaraPage, 10000);
}

openBaccaraBtn?.addEventListener("click", openBaccara);

baccaraBackBtn?.addEventListener("click", () => {
  clearTimeout(baccaraTimer);
  baccaraTimer = null;

  baccaraMusic.currentTime = 0;

  baccaraIntro.classList.add("hidden");
  baccaraPage.classList.add("hidden");

  returnToArchive();
});

/* =========================================
   THE COLOUR STUDY
========================================= */

/* SIX COLOURS */

const colourStudyData = [
  {
    name: "Obsidian Black",
    prefix: "black",
    light: "rgba(110, 110, 125, 0.28)",
    caption:
      "The colour of secrets, silence, and a gentleman who considers smiling an unnecessary disclosure."
  },
  {
    name: "Blood Red",
    prefix: "red",
    light: "rgba(160, 0, 30, 0.4)",
    caption:
      "A colour that has never understood the meaning of subtlety. How fitting."
  },
  {
    name: "Imperial Purple",
    prefix: "purple",
    light: "rgba(105, 40, 155, 0.4)",
    caption:
      "Naturally, His Majesty requires a colour befitting his imaginary throne."
  },
  {
    name: "Antique Gold",
    prefix: "gold",
    light: "rgba(190, 140, 60, 0.35)",
    caption:
      "Old-fashioned elegance. An appreciation for things that refuse to lose their value."
  },
  {
    name: "Graphite Grey",
    prefix: "grey",
    light: "rgba(120, 125, 135, 0.32)",
    caption:
      "Neither entirely light nor dark. A rather convenient place to hide one's intentions."
  },
  {
    name: "Charcoal Navy",
    prefix: "navy",
    light: "rgba(25, 55, 110, 0.4)",
    caption:
      "The colour of midnight thoughts and conversations that should have ended three hours ago."
  }
];

/* SHOW A COLOUR */

function renderColourStudy() {
  const colour = colourStudyData[currentColourIndex];

  colourStudyNumber.textContent =
    `${String(currentColourIndex + 1).padStart(2, "0")} / 06`;

  colourStudyTitle.textContent = colour.name;
  colourStudyCaption.textContent = colour.caption;

  colourStudyLighting.style.background =
    `radial-gradient(ellipse at center, ${colour.light}, transparent 70%)`;

  colourStudyGallery.innerHTML = "";

  for (let i = 1; i <= 3; i++) {
    const frame = document.createElement("div");
    frame.className = "colour-study-image";

    const image = document.createElement("img");
    image.src = `colourstudy/${colour.prefix}${i}.jpg`;
    image.alt = `${colour.name} image ${i}`;
    image.loading = "lazy";

    frame.appendChild(image);
    colourStudyGallery.appendChild(frame);
  }

  previousColourBtn.disabled = currentColourIndex === 0;

  nextColourBtn.textContent =
    currentColourIndex === 5
      ? "FINAL OBSERVATIONS →"
      : "NEXT →";

  colourStudyScreen.scrollTop = 0;
}

/* OPEN ROOM */

function openColourStudy() {
  showScreen(colourStudyScreen);

  colourStudyIntro.classList.remove("hidden");
  colourStudyChamber.classList.add("hidden");
  colourStudyEnding.classList.add("hidden");

  currentColourIndex = 0;

  colourStudyMusic.currentTime = 0;
  playMusic(colourStudyMusic);
}

openColourStudyBtn?.addEventListener("click", openColourStudy);

/* BEGIN */

beginColourStudyBtn?.addEventListener("click", () => {
  colourStudyIntro.classList.add("hidden");
  colourStudyChamber.classList.remove("hidden");

  renderColourStudy();
});

/* PREVIOUS */

previousColourBtn?.addEventListener("click", () => {
  if (currentColourIndex > 0) {
    currentColourIndex--;
    renderColourStudy();
  }
});

/* NEXT */

nextColourBtn?.addEventListener("click", () => {
  if (currentColourIndex < 5) {
    currentColourIndex++;
    renderColourStudy();
  } else {
    colourStudyChamber.classList.add("hidden");
    colourStudyEnding.classList.remove("hidden");
    colourStudyScreen.scrollTop = 0;
  }
});

/* RESTART */

restartColourStudyBtn?.addEventListener("click", () => {
  currentColourIndex = 0;

  colourStudyEnding.classList.add("hidden");
  colourStudyChamber.classList.remove("hidden");

  renderColourStudy();
});

/* BACK TO ARCHIVE */

colourStudyBackBtn?.addEventListener("click", returnToArchive);

/* =========================================
   CRIMES AGAINST ROMANCE
========================================= */

/* NINE EXHIBITS */

const romanceEvidence = [
  {
    title: "Exhibit I: Suspicious Correspondence",
    text: "The defendant has repeatedly tolerated my affection. The court finds this deeply suspicious."
  },
  {
    title: "Exhibit II: L Conspiracy",
    text: "That time you told me the L word!, and you used capital letter for the L in it instead of a small letter l isinuating you actually meant it!!"
  },
  {
    title: "Exhibit III: The Alleged Couple",
    text: "The prosecution presents two figures standing together. which could be us but you keep playing!."
  },
  {
    title: "Exhibit IV: Unreasonable Patience",
    text: "The defendant continues to entertain My nonsense. An astonishing commitment."
  },
  {
    title: "Exhibit V: A Toast to Denial",
    text: "The court raises a glass to Adrian's impressive dedication to denying the obvious."
  },
  {
    title: "Exhibit VI: Crimes of Poetry",
    text: "An alarming amount of romantic language has been detected while talking with me. The investigation continues."
  },
  {
    title: "Exhibit VII: Two Flames",
    text: "Two candles burning side by side. The symbolism is frankly embarrassing."
  },
  {
    title: "Exhibit VIII: The Key to the Heart",
    text: "The defendant is accused of possessing the metaphorical key to my heart."
  },
  {
    title: "Exhibit IX: The Final Rose",
    text: "A single rose. A dramatic conclusion. I dont know what to put here again so pretend its something coo!."
  }
];

/* BUILD GALLERY */

if (romanceEvidenceGallery) {
  romanceEvidenceGallery.innerHTML = "";

  romanceEvidence.forEach((evidence, index) => {
    const card = document.createElement("button");
    card.type = "button";
    card.className = "romance-evidence-card";

    const image = document.createElement("img");
    image.src = `romancecourt/evidence${index + 1}.jpg`;
    image.alt = evidence.title;
    image.loading = "lazy";

    const label = document.createElement("span");
    label.className = "romance-evidence-label";
    label.textContent =
      `EXHIBIT ${String(index + 1).padStart(2, "0")}`;

    card.appendChild(image);
    card.appendChild(label);

    card.addEventListener("click", () => {
      romanceModalImage.src = image.src;
      romanceModalTitle.textContent = evidence.title;
      romanceModalText.textContent = evidence.text;

      romanceEvidenceModal.classList.remove("hidden");
    });

    romanceEvidenceGallery.appendChild(card);
  });
}

/* CLOSE MODAL */

function closeRomanceEvidence() {
  romanceEvidenceModal?.classList.add("hidden");
}

closeRomanceModal?.addEventListener("click", closeRomanceEvidence);

romanceEvidenceModal?.addEventListener("click", event => {
  if (event.target === romanceEvidenceModal) {
    closeRomanceEvidence();
  }
});

/* OPEN COURT */

function openRomanceCourt() {
  showScreen(romanceCourtScreen);

  closeRomanceEvidence();

  romanceAppealResponse.classList.add("hidden");
  romanceAppealBtn.textContent = "I DEMAND AN APPEAL";

  romanceCourtMusic.currentTime = 0;
  playMusic(romanceCourtMusic);
}

openRomanceCourtBtn?.addEventListener("click", openRomanceCourt);

/* APPEAL */

romanceAppealBtn?.addEventListener("click", () => {
  romanceAppealResponse.classList.remove("hidden");
  romanceAppealBtn.textContent = "APPEAL REJECTED";
});

/* BACK TO ARCHIVE */

romanceCourtBackBtn?.addEventListener("click", returnToArchive);

/* =========================================
   THE SUBJECT'S PURSUITS
========================================= */

/* ALL 18 HOBBIES */

const pursuitsData = [
  {
    title: "The Human Mind",
    image: "mind.jpg",
    subtitle: "An investigation into the machinery of human behaviour.",
    hobbies: [
      "Psychological profiling and the compartmentalization of human behavior.",
      "Studying criminology and the phenomenology of criminal behavior.",
      "Studying nonverbal semiotics and forensic interrogation methodology.",
      "Studying survival psychology and human behavior under duress."
    ],
    commentary:
      "Godfather, most people simply ask how someone's day went. You appear to conduct a full psychological assessment."
  },
  {
    title: "Philosophy & Intellectual Inquiry",
    image: "philosophy.jpg",
    subtitle: "Questions that apparently refuse to remain unanswered.",
    hobbies: [
      "Comparative study of ethics, epistemology, metaphysics, political philosophy, and the philosophy of human nature.",
      "Critical examination of power, agency, morality, rationality, and the human condition.",
      "Maintaining a philosophical commonplace compendium.",
      "Compiling a personal intellectual repository of aphorisms, concepts, and observations."
    ],
    commentary:
      "I suspect asking you a simple question is a rather dangerous activity. One might accidentally receive a forty-minute philosophical lecture."
  },
  {
    title: "Strategy & Discipline",
    image: "strategy.jpg",
    subtitle: "Calculated movements and inconveniently elaborate plans.",
    hobbies: [
      "Studying chess theory, positional dynamics, and strategic calculation.",
      "Practicing marksmanship and calisthenic conditioning.",
      "Researching intelligence operations and the historical praxis of espionage."
    ],
    commentary:
      "You cannot possibly expect me to believe you approach a simple board game without constructing seven contingency plans."
  },
  {
    title: "Literature & Creative Expression",
    image: "literature.jpg",
    subtitle: "The written word, examined with unnecessary seriousness.",
    hobbies: [
      "Composing introspective and metaphysical poetry.",
      "Acquiring proficiency in Russian, and French.",
      "Immersing myself in curated literary curricula oriented toward cumulative intellectual mastery.",
      "Studying calligraphic penmanship."
    ],
    commentary:
      "Some people keep diaries. You appear to be preparing an archive for future historians."
  },
  {
    title: "Art, Media & Design",
    image: "arts.jpg",
    subtitle: "Aesthetic pursuits and the meticulous organisation of taste.",
    hobbies: [
      "Conducting rigorous analytical dissections of exceptional media series.",
      "Curating expansive musical repositories indexed by idiosyncratic affective and psychological states.",
      "Architectural drafting and structural delineation."
    ],
    commentary:
      "Godfather, you cannot simply watch a television series. You must apparently submit it for academic peer review."
  }
];

/* BUILD FIVE COLLECTION CARDS */

if (pursuitsCollections) {
  pursuitsCollections.innerHTML = "";

  pursuitsData.forEach((collection, index) => {
    const card = document.createElement("button");
    card.type = "button";
    card.className = "pursuits-card";

    const image = document.createElement("img");
    image.src = `pursuits/${collection.image}`;
    image.alt = collection.title;
    image.loading = "lazy";

    const title = document.createElement("span");
    title.className = "pursuits-card-title";
    title.textContent = collection.title;

    const count = document.createElement("span");
    count.className = "pursuits-card-count";
    count.textContent =
      `${collection.hobbies.length} documented pursuits`;

    card.appendChild(image);
    card.appendChild(title);
    card.appendChild(count);

    card.addEventListener("click", () => {
      showPursuitsCollection(index);
    });

    pursuitsCollections.appendChild(card);
  });
}

/* OPEN A COLLECTION */

function showPursuitsCollection(index) {
  const collection = pursuitsData[index];

  pursuitsDetailsTitle.textContent = collection.title;
  pursuitsDetailsSubtitle.textContent = collection.subtitle;
  pursuitsCommentary.textContent = collection.commentary;

  pursuitsHobbyList.innerHTML = "";

  collection.hobbies.forEach(hobby => {
    const item = document.createElement("li");
    item.textContent = hobby;
    pursuitsHobbyList.appendChild(item);
  });

  pursuitsCollections.classList.add("hidden");
  pursuitsDetails.classList.remove("hidden");

  pursuitsDetails.scrollIntoView({
    behavior: "smooth",
    block: "start"
  });
}

/* RETURN TO COLLECTIONS */

closePursuitsDetails?.addEventListener("click", () => {
  pursuitsDetails.classList.add("hidden");
  pursuitsCollections.classList.remove("hidden");

  pursuitsCollections.scrollIntoView({
    behavior: "smooth",
    block: "start"
  });
});

/* OPEN PURSUITS ROOM */

function openPursuits() {
  showScreen(pursuitsScreen);

  pursuitsDetails.classList.add("hidden");
  pursuitsCollections.classList.remove("hidden");

  pursuitsMusic.currentTime = 0;
  playMusic(pursuitsMusic);
}

openPursuitsBtn?.addEventListener("click", openPursuits);

/* BACK TO ARCHIVE */

pursuitsBackBtn?.addEventListener("click", returnToArchive);

/* =========================================
   CHARACTER BREACH ARCHIVES
========================================= */

/* EDIT YOUR 16 CAPTIONS HERE */

const breachCaptions = [
  "Godfather, would you care to explain this rather unusual behaviour?",
  "Interesting. This doesn't seem very intimidating of you.",
  "A rare moment of softness. Naturally, I documented it.",
  "The subject appears to have forgotten his personality for a moment.",
  "I was told you were a serious gentleman. I have questions.",
  "This is suspiciously adorable. How embarrassing for you.",
  "Your reputation is becoming increasingly difficult to defend.",
  "And here we observe Godfather behaving like an actual human being.",
  "I shall preserve this for future generations.",
  "A fascinating contradiction to your usual intimidating disposition.",
  "You really thought I wouldn't remember this?",
  "The evidence continues to accumulate, Adrikins.",
  "Someone appears to have misplaced their emotional restraint.",
  "I regret to inform you that this was rather endearing.",
  "The subject's carefully constructed image is deteriorating.",
  "And with this, Godfather's intimidating reputation has officially collapsed."
];

/* BUILD ALL 16 CARDS */

if (breachGallery) {
  breachGallery.innerHTML = "";

  for (let i = 1; i <= 16; i++) {
    const card = document.createElement("button");
    card.type = "button";
    card.className = "breach-card";

    const image = document.createElement("img");
    image.src = `characterbreach/breach${i}.jpeg`;
    image.alt = `Character breach screenshot ${i}`;
    image.loading = "lazy";

    const number = document.createElement("span");
    number.className = "breach-card-number";
    number.textContent =
      `EXHIBIT ${String(i).padStart(2, "0")}`;

    const caption = document.createElement("span");
    caption.className = "breach-card-caption";
    caption.textContent = breachCaptions[i - 1];

    card.appendChild(image);
    card.appendChild(number);
    card.appendChild(caption);

    card.addEventListener("click", () => {
      breachModalTitle.textContent = number.textContent;
      breachModalImage.src = image.src;
      breachModalCaption.textContent = breachCaptions[i - 1];
      breachModal.classList.remove("hidden");
    });

    breachGallery.appendChild(card);
  }
}

/* CLOSE ENLARGED SCREENSHOT */

function closeBreachModal() {
  breachModal?.classList.add("hidden");
}

breachModalClose?.addEventListener("click", closeBreachModal);

breachModal?.addEventListener("click", event => {
  if (event.target === breachModal) {
    closeBreachModal();
  }
});

/* OPEN CHARACTER BREACH */

function openCharacterBreach() {
  showScreen(characterBreachScreen);

  closeBreachModal();

  breachMusic.currentTime = 0;
  playMusic(breachMusic);
}

openCharacterBreachBtn?.addEventListener(
  "click",
  openCharacterBreach
);

/* BACK TO ARCHIVE */

breachBackBtn?.addEventListener("click", returnToArchive);

/* =========================================
   PSYCHOLOGICAL EVALUATION
========================================= */

/* FIVE QUESTIONS */

const psychQuestions = [
  {
    question: "Godfather, what do you do when someone asks how you're feeling?",
    answers: [
      { text: "Provide a detailed philosophical analysis.", points: 20 },
      { text: "Change the subject with unsettling elegance.", points: 15 },
      { text: "Answer normally, like a reasonable person.", points: 5 }
    ],
    commentary:
      "A fascinating response. The investigator remains suspicious."
  },
  {
    question: "What is your preferred response to Enola's terrible pickup lines?",
    answers: [
      { text: "Pretend to be unimpressed.", points: 20 },
      { text: "Deliver an unnecessarily sophisticated insult.", points: 15 },
      { text: "Admit they're wonderful.", points: 5 }
    ],
    commentary:
      "Denial is becoming a recurring theme."
  },
  {
    question: "What happens when someone catches you being affectionate?",
    answers: [
      { text: "Immediately restore my intimidating persona.", points: 20 },
      { text: "Claim the evidence has been misinterpreted.", points: 15 },
      { text: "Accept that I am occasionally adorable.", points: 5 }
    ],
    commentary:
      "The subject appears deeply committed to plausible deniability."
  },
  {
    question: "How do you choose your favourite colours?",
    answers: [
      { text: "They must resemble the interior of a gothic palace.", points: 20 },
      { text: "Dark, dramatic, and appropriately mysterious.", points: 15 },
      { text: "I simply like the colours.", points: 5 }
    ],
    commentary:
      "The aesthetic evidence is overwhelming."
  },
  {
    question: "Final question: Are you secretly fond of Enola?",
    answers: [
      { text: "I refuse to answer without legal representation.", points: 20 },
      { text: "That is a deeply inappropriate question.", points: 15 },
      { text: "Yes, obviously.", points: 5 }
    ],
    commentary:
      "The court appreciates your cooperation. Mostly."
  }
];

/* RESET */

function resetPsychEvaluation() {
  clearTimeout(psychAdvanceTimer);
  psychAdvanceTimer = null;

  psychQuestionIndex = 0;
  psychSuspicion = 0;

  psychMeterFill.style.width = "0%";
  psychMeterValue.textContent = "0%";
  psychCommentary.textContent = "";

  psychStart.classList.remove("hidden");
  psychQuiz.classList.add("hidden");
  psychResult.classList.add("hidden");
}

/* SHOW QUESTION */

function showPsychQuestion() {
  const current = psychQuestions[psychQuestionIndex];

  psychProgress.textContent =
    `QUESTION ${psychQuestionIndex + 1} OF ${psychQuestions.length}`;

  psychQuestion.textContent = current.question;
  psychAnswers.innerHTML = "";
  psychCommentary.textContent = "";

  current.answers.forEach(answer => {
    const button = document.createElement("button");

    button.type = "button";
    button.className = "psych-answer";
    button.textContent = answer.text;

    button.addEventListener("click", () => {
      psychAnswers.querySelectorAll("button").forEach(item => {
        item.disabled = true;
      });

      psychSuspicion += answer.points;
      psychSuspicion = Math.min(psychSuspicion, 100);

      psychMeterFill.style.width = `${psychSuspicion}%`;
      psychMeterValue.textContent = `${psychSuspicion}%`;

      psychCommentary.textContent = current.commentary;

      psychQuestionIndex++;

      psychAdvanceTimer = setTimeout(() => {
        if (psychQuestionIndex < psychQuestions.length) {
          showPsychQuestion();
        } else {
          showPsychResult();
        }
      }, 900);
    });

    psychAnswers.appendChild(button);
  });
}

/* RESULTS */

function showPsychResult() {
  psychQuiz.classList.add("hidden");
  psychResult.classList.remove("hidden");

  psychFinalScore.textContent =
    `FINAL SUSPICION LEVEL: ${psychSuspicion}%`;

  psychScreen.scrollTop = 0;
}

/* OPEN ROOM */

function openPsychEvaluation() {
  showScreen(psychScreen);

  resetPsychEvaluation();

  psychMusic.currentTime = 0;
  playMusic(psychMusic);
}

openPsychBtn?.addEventListener("click", openPsychEvaluation);

/* BEGIN */

psychBeginBtn?.addEventListener("click", () => {
  psychStart.classList.add("hidden");
  psychQuiz.classList.remove("hidden");

  showPsychQuestion();
});

/* RETAKE */

psychRetakeBtn?.addEventListener("click", () => {
  resetPsychEvaluation();

  psychStart.classList.add("hidden");
  psychQuiz.classList.remove("hidden");

  showPsychQuestion();
});

/* BACK TO ARCHIVE */

psychBackBtn?.addEventListener("click", returnToArchive);

/* =========================================
   END OF SCRIPT
========================================= */
/* =========================================
   THE GENTLEMAN'S CINEMATIC LIBRARY
========================================= */

const cinematicLibraryScreen =
  document.getElementById("cinematicLibraryScreen");

const openCinematicLibraryBtn =
  document.getElementById("openCinematicLibraryBtn");

const cinematicBackBtn =
  document.getElementById("cinematicBackBtn");

const cinematicEntrance =
  document.getElementById("cinematicEntrance");

const cinematicTierScreen =
  document.getElementById("cinematicTierScreen");

const cinematicGalleryScreen =
  document.getElementById("cinematicGalleryScreen");

const cinematicCollectionsBackBtn =
  document.getElementById("cinematicCollectionsBackBtn");

const cinematicTierBackBtn =
  document.getElementById("cinematicTierBackBtn");

const cinematicCollectionTitle =
  document.getElementById("cinematicCollectionTitle");

const cinematicTierButtons =
  document.getElementById("cinematicTierButtons");

const cinematicGalleryEyebrow =
  document.getElementById("cinematicGalleryEyebrow");

const cinematicGalleryTitle =
  document.getElementById("cinematicGalleryTitle");

const cinematicGalleryDescription =
  document.getElementById("cinematicGalleryDescription");

const cinematicSearch =
  document.getElementById("cinematicSearch");

const cinematicGallery =
  document.getElementById("cinematicGallery");

const cinematicLoadMoreBtn =
  document.getElementById("cinematicLoadMoreBtn");

const cinematicEmptyMessage =
  document.getElementById("cinematicEmptyMessage");

const cinematicMusic =
  new Audio("cinematiclibrary/cinematicmusic.mp3");

cinematicMusic.loop = true;
cinematicMusic.volume = 0.5;

/* REGISTER CINEMA WITH EXISTING NAVIGATION */

screens.push(cinematicLibraryScreen);
allMusic.push(cinematicMusic);

/* KEEP THE GLOBAL MUSIC BUTTON WORKING */

const originalMusicForCurrentScreen = musicForCurrentScreen;

musicForCurrentScreen = function () {
  if (currentScreen === cinematicLibraryScreen) {
    return cinematicMusic;
  }

  return originalMusicForCurrentScreen();
};

/* =========================================
   COLLECTION DATA
========================================= */

const cinematicData = {
  series: {
    title: "The Television Salon",
    prefix: "series",
    folder: "series",
    jpgs: [7, 15],

    tiers: {
      1: [
        "Mindhunter",
        "Breaking Bad",
        "Hannibal (NBC)",
        "True Detective (S1)",
        "Strangers From Hell",
        "Squid Game",
        "Mouse (2021)",
        "Dexter (S1-S4)",
        "Sherlock (S1-S3)",
        "Alice in Borderland"
      ],

      2: [
        "Wednesday",
        "The Last Of Us",
        "Harry Potter And The Goblet Of Fire"
      ],

      3: [
        "Stranger Things",
        "The Amazing Digital Circus",
        "The Legend Of The Blue Sea"
      ]
    }
  },

  movies: {
    title: "The Grand Film Theatre",
    prefix: "movie",
    folder: "movies",
    jpgs: [3, 7, 15, 33, 37, 38],

    tiers: {
      1: [
        "Se7en",
        "Zodiac",
        "Gone Girl",
        "Memento",
        "The Matrix",
        "The Chaser",
        "Cure (1997)",
        "The Prestige",
        "Nightcrawler",
        "The Godfather",
        "Shutter Island",
        "Psycho (1960)",
        "Predestination",
        "V For Vendetta",
        "Old Boy (2003)",
        "Infernal Affairs",
        "The Handmaiden",
        "The Truman Show",
        "Memories Of Murder",
        "I Saw The Devil (2010)",
        "No country for old men",
        "The silence of the lambs (1991)",
        "Perfume: The Story Of A Murderer"
      ],

      2: [
        "V.I.P.",
        "Lucy",
        "Parasite",
        "Titanic (1997)",
        "American psycho",
        "Fight Club (1999)",
        "Taxi Driver (1976)",
        "Alita: Battle Angel",
        "Blade Runner 2099",
        "Memories Of Murder",
        "Project Wolf Hunting",
        "The Vanishing (1988)",
        "A Space Odyssey (1968)",
        "The House That Jack Built",
        "The Witch ~ The Subversion",
        "Everything everywhere all at once"
      ]
    }
  },

  animation: {
    title: "The Animated Cabinet",
    prefix: "a",
    folder: "animation",
    jpgs: [13, 14, 37, 50],

    tiers: {
      1: [
        "Monster",
        "Death Note",
        "Psycho-Pass",
        "Attack on Titan",
        "Bungo Stray Dogs",
        "Terror in Resonance",
        "Moriarty the Patriot",
        "Animatrix",
        "Steins; Gate",
        "Tomodachi Game",
        "Parasyte: The Maxim",
        "Neon Genesis Evangelion",
        "Undead Murder Girl Farce",
        "Vampire Hunter D:Bloodlust",
        "Hellsing Ultimate (uncensored)",
        "Bleach: Thousand-Year Blood War",
        "Code Geass: Lelouch of the Rebellion"
      ],

      2: [
        "Ergo Proxy",
        "Angel's Egg",
        "Castlevania",
        "Perfect Blue",
        "Hell Paradise",
        "Death Parade",
        "Jujutsu Kaisen",
        "Chainsaw Man",
        "Paranoia Agent",
        "Love, Death & Robots",
        "Grave of the Fireflies",
        "Sword of the Stranger",
        "Erased",
        "Arcane",
        "Paprika",
        "91 Days",
        "Link Click",
        "inuyashiki",
        "Nier: Automata",
        "Blade Of The Guardians",
        "Serial Experiments: Lain",
        "Cyberpunk Edge runners(S1)",
        "Kabaneri Of The Iron Fortress"
      ],

      3: [
        "Black Butler",
        "Scissor Seven",
        "Spirited Away",
        "Demon Slayer",
        "One Punch Man",
        "Vivy Fluorite Eyes",
        "Devil Man Cry Baby",
        "Howl's Moving Castle",
        "Fog Hill Of The Five Elements",
        "Yamishibai (Selected Episodes)",
        "Tensei Shitara Slime Datta Ken",
        "The legend of princess Kaguya",
        "Avatar: Legend of the Last Airbender"
      ]
    }
  }
};

/* =========================================
   TIER INFORMATION
========================================= */

const cinematicTierInfo = {
  1: {
    name: "QUINTESSENCE",
    roman: "I",
    className: "cinematic-tier-one",
    description:
      "The highest classification. The subject's most treasured cinematic selections."
  },

  2: {
    name: "PENULTIMATE",
    roman: "II",
    className: "cinematic-tier-two",
    description:
      "A distinguished secondary collection, preserved with considerable admiration."
  },

  3: {
    name: "ENTERTAINMENT",
    roman: "III",
    className: "cinematic-tier-three",
    description:
      "The subject's more leisurely indulgences. Relatively speaking."
  }
};

let currentCinematicCollection = null;
let currentCinematicTier = null;
let cinematicVisibleCount = 0;

const CINEMATIC_BATCH_SIZE = 9;

/* =========================================
   SCREEN HELPERS
========================================= */

function cinematicShowPanel(panel) {
  [
    cinematicEntrance,
    cinematicTierScreen,
    cinematicGalleryScreen
  ].forEach(item => item.classList.add("hidden"));

  panel.classList.remove("hidden");
  cinematicLibraryScreen.scrollTop = 0;
}

/* =========================================
   OPEN CINEMA
========================================= */

function openCinematicLibrary() {
  showScreen(cinematicLibraryScreen);

  currentCinematicCollection = null;
  currentCinematicTier = null;

  cinematicSearch.value = "";

  cinematicShowPanel(cinematicEntrance);

  cinematicMusic.currentTime = 0;
  playMusic(cinematicMusic);
}

openCinematicLibraryBtn?.addEventListener(
  "click",
  openCinematicLibrary
);

/* =========================================
   COLLECTION SELECTION
========================================= */

document.querySelectorAll(
  ".cinematic-collection-card"
).forEach(button => {
  button.addEventListener("click", () => {
    openCinematicCollection(button.dataset.collection);
  });
});

function openCinematicCollection(collectionKey) {
  const collection = cinematicData[collectionKey];

  if (!collection) return;

  currentCinematicCollection = collectionKey;

  cinematicCollectionTitle.textContent = collection.title;
  cinematicTierButtons.innerHTML = "";

  Object.entries(collection.tiers).forEach(([tier, titles]) => {
    const info = cinematicTierInfo[tier];

    const button = document.createElement("button");
    button.type = "button";
    button.className =
      `cinematic-tier-button ${info.className}`;

    const roman = document.createElement("span");
    roman.className = "cinematic-tier-roman";
    roman.textContent = info.roman;

    const name = document.createElement("span");
    name.className = "cinematic-tier-name";
    name.textContent = info.name;

    const count = document.createElement("span");
    count.className = "cinematic-tier-count";
    count.textContent = `${titles.length} ENTRIES`;

    button.appendChild(roman);
    button.appendChild(name);
    button.appendChild(count);

    button.addEventListener("click", () => {
      openCinematicTier(Number(tier));
    });

    cinematicTierButtons.appendChild(button);
  });

  cinematicShowPanel(cinematicTierScreen);
}

/* =========================================
   OPEN TIER
========================================= */

function openCinematicTier(tier) {
  currentCinematicTier = tier;
  cinematicVisibleCount = CINEMATIC_BATCH_SIZE;

  const collection =
    cinematicData[currentCinematicCollection];

  const info = cinematicTierInfo[tier];

  cinematicGalleryEyebrow.textContent =
    `TIER ${info.roman} · ${info.name}`;

  cinematicGalleryTitle.textContent =
    collection.title;

  cinematicGalleryDescription.textContent =
    info.description;

  cinematicSearch.value = "";

  cinematicShowPanel(cinematicGalleryScreen);
  renderCinematicGallery();
}

/* =========================================
   GET CORRECT IMAGE PATH
========================================= */

function cinematicImagePath(collection, index) {
  const extension = collection.jpgs.includes(index)
    ? "jpg"
    : "gif";

  return `cinematiclibrary/${collection.folder}/${collection.prefix}${index}.${extension}`;
}

/* =========================================
   GET TITLES WITH ORIGINAL FILE NUMBERS
========================================= */

function getCinematicEntries() {
  const collection =
    cinematicData[currentCinematicCollection];

  const tier = currentCinematicTier;

  let fileNumber = 1;
  const entries = [];

  Object.entries(collection.tiers).forEach(([tierKey, titles]) => {
    titles.forEach(title => {
      if (Number(tierKey) === tier) {
        entries.push({
          title,
          fileNumber
        });
      }

      fileNumber++;
    });
  });

  return entries;
}

/* =========================================
   RENDER POSTERS
========================================= */

function renderCinematicGallery() {
  const collection =
    cinematicData[currentCinematicCollection];

  const searchText =
    cinematicSearch.value.trim().toLowerCase();

  const entries = getCinematicEntries().filter(entry =>
    entry.title.toLowerCase().includes(searchText)
  );

  cinematicGallery.innerHTML = "";

  const visibleEntries =
    entries.slice(0, cinematicVisibleCount);

  visibleEntries.forEach(entry => {
    const card = document.createElement("div");
    card.className = "cinematic-poster-card";

    const image = document.createElement("img");
    image.src =
      cinematicImagePath(collection, entry.fileNumber);

    image.alt = entry.title;
    image.loading = "lazy";

    const title = document.createElement("span");
    title.className = "cinematic-poster-title";
    title.textContent = entry.title;

    const number = document.createElement("span");
    number.className = "cinematic-poster-number";
    number.textContent =
      `EXHIBIT ${String(entry.fileNumber).padStart(2, "0")}`;

    card.appendChild(image);
    card.appendChild(title);
    card.appendChild(number);

    cinematicGallery.appendChild(card);
  });

  cinematicEmptyMessage.classList.toggle(
    "hidden",
    entries.length !== 0
  );

  cinematicLoadMoreBtn.classList.toggle(
    "hidden",
    cinematicVisibleCount >= entries.length
  );
}

/* =========================================
   SEARCH
========================================= */

cinematicSearch?.addEventListener("input", () => {
  cinematicVisibleCount = CINEMATIC_BATCH_SIZE;
  renderCinematicGallery();
});

/* =========================================
   LOAD MORE
========================================= */

cinematicLoadMoreBtn?.addEventListener("click", () => {
  cinematicVisibleCount += CINEMATIC_BATCH_SIZE;
  renderCinematicGallery();
});

/* =========================================
   BACK NAVIGATION
========================================= */

cinematicTierBackBtn?.addEventListener("click", () => {
  cinematicShowPanel(cinematicTierScreen);
});

cinematicCollectionsBackBtn?.addEventListener("click", () => {
  cinematicShowPanel(cinematicEntrance);
});

cinematicBackBtn?.addEventListener("click", () => {
  cinematicMusic.pause();
  cinematicMusic.currentTime = 0;

  returnToArchive();
});

/* =========================================
   END OF CINEMATIC LIBRARY
========================================= */
/* =========================================
   THE SELF: SOUND ARCHIVE
========================================= */

const soundArchiveScreen =
  document.getElementById("soundArchiveScreen");

const openSoundArchiveBtn =
  document.getElementById("openSoundArchiveBtn");

const soundBackBtn =
  document.getElementById("soundBackBtn");

const soundRecordGallery =
  document.getElementById("soundRecordGallery");

const soundAudio =
  document.getElementById("soundAudio");

const soundNowPlaying =
  document.getElementById("soundNowPlaying");

const soundNowArtist =
  document.getElementById("soundNowArtist");

const soundPlayerVinyl =
  document.getElementById("soundPlayerVinyl");

const soundPrevious =
  document.getElementById("soundPrevious");

const soundPlayPause =
  document.getElementById("soundPlayPause");

const soundNext =
  document.getElementById("soundNext");

const soundSeek =
  document.getElementById("soundSeek");

const soundVolume =
  document.getElementById("soundVolume");

const soundCurrentTime =
  document.getElementById("soundCurrentTime");

const soundDuration =
  document.getElementById("soundDuration");

const soundMovementChapters =
  document.getElementById("soundMovementChapters");

const soundCatalogue =
  document.getElementById("soundCatalogue");

const soundCatalogueSearch =
  document.getElementById("soundCatalogueSearch");

const soundCatalogueCount =
  document.getElementById("soundCatalogueCount");

/* REGISTER THE NEW SCREEN */

if (soundArchiveScreen && !screens.includes(soundArchiveScreen)) {
  screens.push(soundArchiveScreen);
}

/* REGISTER MUSIC WITH EXISTING CONTROLS */

if (soundAudio && !allMusic.includes(soundAudio)) {
  allMusic.push(soundAudio);
}

/* =========================================
   TOP TEN SONGS
========================================= */

const soundTopTen = [
  ["Fate", "Shiro Sagisu"],
  ["Numb", "MARINA"],
  ["My Way", "Frank Sinatra"],
  ["Please Please Please Let Me Get What I Want", "The Smiths"],
  ["Hell's Comin With Me", "Poor Man's Poison"],
  ["Du Hast", "Rammstein"],
  ["Are You Satisfied", "MARINA"],
  ["Andromeda", "Weyes Blood"],
  ["I Know It's Over", "The Smiths"],
  ["I Lied", "Lord Huron"]
];

let soundCurrentIndex = -1;

function soundFormatTime(seconds) {
  if (!Number.isFinite(seconds)) return "0:00";

  const minutes = Math.floor(seconds / 60);
  const remainder = Math.floor(seconds % 60);

  return `${minutes}:${String(remainder).padStart(2, "0")}`;
}

function soundUpdatePlayingState() {
  const playing = !soundAudio.paused;

  soundPlayPause.textContent = playing ? "⏸" : "▶";

  soundPlayerVinyl.classList.toggle("playing", playing);

  soundRecordGallery.querySelectorAll(".sound-record-card")
    .forEach((card, index) => {
      card.classList.toggle("active", index === soundCurrentIndex);
      card.classList.toggle(
        "playing",
        index === soundCurrentIndex && playing
      );
    });
}

function soundSelectSong(index) {
  if (index < 0 || index >= soundTopTen.length) return;

  soundCurrentIndex = index;

  const [title, artist] = soundTopTen[index];

  soundAudio.src = `soundarchive/song${index + 1}.mp3`;

  soundNowPlaying.textContent = title;
  soundNowArtist.textContent = artist;

  soundSeek.value = 0;
  soundCurrentTime.textContent = "0:00";
  soundDuration.textContent = "0:00";

  playMusic(soundAudio).then(soundUpdatePlayingState);
}

soundTopTen.forEach(([title, artist], index) => {
  const card = document.createElement("button");

  card.type = "button";
  card.className = "sound-record-card";

  const vinyl = document.createElement("div");
  vinyl.className = "sound-vinyl";

  const label = document.createElement("div");
  label.className = "sound-vinyl-label";
  label.textContent = "THE SELF";

  vinyl.appendChild(label);

  const titleElement = document.createElement("span");
  titleElement.className = "sound-record-title";
  titleElement.textContent = title;

  const artistElement = document.createElement("span");
  artistElement.className = "sound-record-artist";
  artistElement.textContent = artist;

  const number = document.createElement("span");
  number.className = "sound-record-number";
  number.textContent = `RECORD ${String(index + 1).padStart(2, "0")}`;

  card.append(vinyl, titleElement, artistElement, number);

  card.addEventListener("click", () => {
    soundSelectSong(index);
  });

  soundRecordGallery.appendChild(card);
});

/* =========================================
   MUSIC CONTROLS
========================================= */

soundPlayPause?.addEventListener("click", () => {
  if (soundCurrentIndex === -1) {
    soundSelectSong(0);
    return;
  }

  if (soundAudio.paused) {
    playMusic(soundAudio).then(soundUpdatePlayingState);
  } else {
    soundAudio.pause();
    soundUpdatePlayingState();
  }
});

soundPrevious?.addEventListener("click", () => {
  const previous =
    soundCurrentIndex <= 0
      ? soundTopTen.length - 1
      : soundCurrentIndex - 1;

  soundSelectSong(previous);
});

soundNext?.addEventListener("click", () => {
  const next =
    (soundCurrentIndex + 1) % soundTopTen.length;

  soundSelectSong(next);
});

soundAudio?.addEventListener("play", soundUpdatePlayingState);
soundAudio?.addEventListener("pause", soundUpdatePlayingState);

soundAudio?.addEventListener("timeupdate", () => {
  if (!Number.isFinite(soundAudio.duration)) return;

  soundCurrentTime.textContent =
    soundFormatTime(soundAudio.currentTime);

  soundSeek.value =
    (soundAudio.currentTime / soundAudio.duration) * 100;
});

soundAudio?.addEventListener("loadedmetadata", () => {
  soundDuration.textContent =
    soundFormatTime(soundAudio.duration);
});

soundSeek?.addEventListener("input", () => {
  if (Number.isFinite(soundAudio.duration)) {
    soundAudio.currentTime =
      (Number(soundSeek.value) / 100) * soundAudio.duration;
  }
});

soundVolume?.addEventListener("input", () => {
  soundAudio.volume = Number(soundVolume.value) / 100;
});

soundAudio.volume = 0.5;

soundAudio?.addEventListener("ended", () => {
  soundNext.click();
});

/* =========================================
   SEVEN MOVEMENTS
========================================= */

const soundMovements = [
  {
    title: "I. The Ontological Assertion",
    subtitle:
      "The establishment of identity through the perpetual negotiation between fate, agency, and the imperative of becoming."
  },
  {
    title: "II. The Exteriorisation of the Will",
    subtitle:
      "The outward manifestation of ambition, dominion, antagonism, and the more imperious dispositions of the self."
  },
  {
    title: "III. The Dionysian Contradiction",
    subtitle:
      "The convergence of exhilaration, desire, pleasure, affection, and the irreconcilable impulses constituting the affirmative dimensions of the self."
  },
  {
    title: "IV. The Autopsy of Identity",
    subtitle:
      "The dissection of the self through introspection, disillusionment, self-reproach, and the confrontation with its less defensible constitutions."
  },
  {
    title: "V. The Geography of Estrangement",
    subtitle:
      "The external manifestations of solitude, alienation, nostalgia, and the irretrievable distance between the self and the world it inhabits."
  },
  {
    title: "VI. The Intimate Abyss",
    subtitle:
      "The internalisation of solitude through attachment, longing, emotional desolation, and the irreducible vulnerability of the self."
  },
  {
    title: "VII. The Universality of Becoming",
    subtitle:
      "The comprehensive recognition of the self within the broader human condition, culminating in an acceptance of its contradictions, impermanence, and irreducible complexity."
  }
];

soundMovements.forEach(movement => {
  const chapter = document.createElement("details");
  chapter.className = "sound-movement";

  const summary = document.createElement("summary");
  summary.textContent = movement.title;

  const content = document.createElement("div");
  content.className = "sound-movement-content";

  const paragraph = document.createElement("p");
  paragraph.textContent = movement.subtitle;

  content.appendChild(paragraph);
  chapter.append(summary, content);

  soundMovementChapters.appendChild(chapter);
});

/* =========================================
   SOUND ARCHIVE NAVIGATION
========================================= */

openSoundArchiveBtn?.addEventListener("click", () => {
  showScreen(soundArchiveScreen);

  stopAllMusic();

  soundArchiveScreen.scrollTop = 0;
});

soundBackBtn?.addEventListener("click", () => {
  soundAudio.pause();
  soundAudio.currentTime = 0;

  returnToArchive();
});

/* =========================================
   END OF SOUND ARCHIVE
========================================= */
/* =========================================
   THE SELF
   COMPLETE MUSICAL REPOSITORY
========================================= */

/*
   These songs are displayed as catalogue entries.

   The ten downloadable favourites remain in
   the playable record collection above.

   Screenshot overlaps are removed.
   Original playlist order is preserved.
*/

const soundRepositorySongs = [

  // =====================================
  // BATCH 1
  // =====================================

  ["Please Please Please Let Me Get What I Want", "The Smiths"],
  ["Fate", "Shiro SAGISU"],
  ["Darker Things", "Lily Kershaw"],
  ["Hell's Comin' with Me", "Poor Man's Poison"],
  ["The Family Jewels", "MARINA"],
  ["Andromeda", "Weyes Blood"],
  ["Are You Satisfied?", "MARINA"],
  ["I Know It's Over - 2011 Remaster", "The Smiths"],
  ["I Am Not a Robot", "MARINA"],
  ["The Winner Takes It All", "ABBA"],
  ["Anti-Hero", "Taylor Swift"],
  ["My Way", "Frank Sinatra"],
  ["Skyfall", "Adele"],
  ["Starring Role", "MARINA"],
  ["Exit Music (For a Film)", "Radiohead"],
  ["I See Red", "Everybody Loves an Outlaw"],
  ["Careless Whisper", "Seether"],
  ["Rolling in the Deep", "Adele"],
  ["BLEACH TYBW theme", "Shiro SAGISU"],
  ["Ты Же Не Знаешь Кто Я / Ty Zhe N...", "Molchat Doma"],

  // =====================================
  // BATCH 2
  // =====================================

  ["Du hast", "Rammstein"],
  ["Monolith", "Twin Tribes"],
  ["Mount Everest", "Labrinth"],
  ["Be Prepared", "Jeremy Irons, Whoopi Goldberg and others"],
  ["Devil in Disguise", "Marino"],
  ["Enemy (with JID)", "Imagine Dragons, JID"],
  ["Little Dark Age", "MGMT"],
  ["Fears Become Wishes", "Lily Kershaw"],
  ["For the Damaged Coda", "Blonde Redhead"],
  ["Achilles Come Down", "Gang of Youths"],
  ["天使のたまご メインテーマ", "YOSHIHIRO KANNO"],
  ["Lay All Your Love on Me", "ABBA"],
  ["Venus Fly Trap", "MARINA"],
  ["All I Can Say", "Kali Uchis"],
  ["Back to Black", "Amy Winehouse"],
  ["vampire", "Olivia Rodrigo"],
  ["As the World Caves In", "Matt Maltese"],
  ["My Heart Is Buried in Venice", "Ricky Montgomery"],
  ["I Lied (with August Ponthier)", "Lord Huron, August Ponthier"],
  ["Never Let Me Go", "Florence + The Machine"],
  ["Love Like Ghosts", "Lord Huron"],

  // =====================================
  // BATCH 3
  // =====================================

  ["Time After Time", "Cyndi Lauper"],
  ["Back to the Old House - 2011 Remaster", "The Smiths"],
  ["Beat It", "Michael Jackson"],
  ["Toxic", "BoyWithUke"],
  ["hideaway", "Marino"],
  ["Im Doing Fine", "Marino, Promoting Sounds"],
  ["Self Aware", "Temper City"],
  ["El Dorado", "Stellar"],
  ["Mind Over Matter (Reprise)", "Young the Giant"],
  ["Heaven Knows I'm Miserable No...", "The Smiths"],
  ["Chamber of Reflection", "Mac DeMarco"],
  ["Genesis", "Grimes"],
  ["End of Beginning", "Djo"],
  ["よあけのうた - Yoake no uta", "jo0ji"],
  ["down to the river", "MYTCH"],
  ["I Don't Wanna Be Me", "Type O Negative"],
  ["Feuer frei!", "Rammstein"],
  ["How Soon Is Now? - 2011 Remaster", "The Smiths"],
  ["Demons", "Imagine Dragons"],
  ["What Was I Made For? [From The...", "Billie Eilish"],
  ["When It's Cold I'd Like to Die", "Moby, Mimi Goese"],
  ["Soft Dark Nothing", "Lily Kershaw"],

  // =====================================
  // BATCH 4
  // =====================================

  ["Halley's Comet", "Billie Eilish"],
  ["Tiny Sparrow", "Peter, Paul and Mary"],
  ["Trying My Best", "Anson Seabra"],
  ["500 Miles", "Peter, Paul and Mary"],
  ["Youth", "Daughter"],
  ["End Of The World", "Searows"],
  ["House Song", "Searows"],
  ["Fourth of July", "Sufjan Stevens"],
  ["X's", "Cigarettes After Sex"],
  ["lover's grip", "Them & I"],
  ["Somewhere Only We Know", "rhianne"],
  ["worship or love", "Them & I"],
  ["Retreating Into A Dying Mind", "miserable teens club"],
  ["All I Need", "Radiohead"],
  ["First Love/Late Spring", "Mitski"],
  ["A Different Age", "Current Joys"],
  ["Atlantis", "Seafret"],

  // =====================================
  // FINAL BATCH
  // =====================================

  ["Love In The Dark", "Adele"],
  ["How to Save a Life", "The Fray"],
  ["The Mask And The Mirror", "Poor Man's Poison"],
  ["As It Seems", "Lily Kershaw"],
  ["Average", "Sushi Soucy"],
  ["Michael in the Bathroom", "George Salazar"],
  ["Ghosting", "Mother Mother"],
  ["Kokoronashi", "majiko"],
  ["Space Song", "Beach House"],
  ["Suffer Little Children - 2011 Remaster", "The Smiths"],
  ["Wind", "Akeboshi"],
  ["Return To Innocence", "Enigma"],
  ["Forever Young", "Lily Kershaw"],
  ["someday i'll get it", "Alek Olsen"],
  ["Asleep - 2011 Remaster", "The Smiths"],
  ["Apocalypse", "Cigarettes After Sex"],
  ["Sonne", "Rammstein"],
  ["Love Crime - Amuse-Bouche V...", "Siouxsie"],
  ["Pushkin's Garland: Reveille", "Georgy Sviridov"],
  ["Bloodfest (From Mizumono)", "Brian Reitzell"]

];

/* =========================================
   EXCLUDE THE TEN PLAYABLE FAVOURITES
========================================= */

/*
   Match titles with artists so that songs
   with similar names are not removed by mistake.
*/

const soundFavouriteKeys = new Set(
  soundTopTen.map(([title, artist]) =>
    `${title.toLowerCase().replace(/[^a-z0-9]/g, "")}|${artist.toLowerCase().replace(/[^a-z0-9]/g, "")}`
  )
);

function soundNormalise(value) {
  return value
    .toLowerCase()
    .replace(/[^a-z0-9]/g, "");
}

const soundRemainingSongs = soundRepositorySongs
  .map(([title, artist], index) => ({
    title,
    artist,
    originalNumber: index + 1
  }))
  .filter(song => {
    const key =
      `${soundNormalise(song.title)}|${soundNormalise(song.artist)}`;

    return !soundFavouriteKeys.has(key);
  });

/* =========================================
   BUILD THE CATALOGUE
========================================= */

function renderSoundCatalogue() {

  if (!soundCatalogue || !soundCatalogueSearch) return;

  const searchText =
    soundCatalogueSearch.value.trim().toLowerCase();

  const matchingSongs = soundRemainingSongs.filter(song => {

    const searchableText =
      `${song.title} ${song.artist}`.toLowerCase();

    return searchableText.includes(searchText);

  });

  soundCatalogue.innerHTML = "";

  matchingSongs.forEach(song => {

    const item = document.createElement("div");
    item.className = "sound-catalogue-item";

    const number = document.createElement("span");
    number.className = "sound-catalogue-number";

    number.textContent =
      String(song.originalNumber).padStart(3, "0");

    const details = document.createElement("div");
    details.className = "sound-catalogue-details";

    const title = document.createElement("div");
    title.className = "sound-catalogue-title";
    title.textContent = song.title;

    const artist = document.createElement("div");
    artist.className = "sound-catalogue-artist";
    artist.textContent = song.artist;

    details.appendChild(title);
    details.appendChild(artist);

    item.appendChild(number);
    item.appendChild(details);

    soundCatalogue.appendChild(item);

  });

  if (soundCatalogueCount) {

    soundCatalogueCount.textContent =
      `${matchingSongs.length} OF ${soundRemainingSongs.length} ARCHIVED COMPOSITIONS`;

  }

  if (matchingSongs.length === 0) {

    const message = document.createElement("p");

    message.className = "sound-catalogue-empty";

    message.textContent =
      "No compositions match your search, Godfather.";

    soundCatalogue.appendChild(message);

  }
}

/* =========================================
   SEARCH FUNCTIONALITY
========================================= */

soundCatalogueSearch?.addEventListener(
  "input",
  renderSoundCatalogue
);

/* =========================================
   INITIALISE THE CATALOGUE
========================================= */

renderSoundCatalogue();

/* =========================================
   END OF MUSICAL REPOSITORY
========================================= */
/* ============================================
   THE INTELLECTUAL TRIALS & REWARDS
   Complete standalone JavaScript
============================================ */

(() => {
  "use strict";

  const $ = id => document.getElementById(id);

  const room = $("intellectualTrialsScreen");
  if (room && !screens.includes(room)) {
  screens.push(room);
}

  if (!room) {
    console.warn("Intellectual Trials HTML section not found.");
    return;
  }

  const music = $("trialRoomMusic");
  const video = $("trialRewardVideo");
  /* REGISTER INTELLECTUAL TRIALS MUSIC */

if (music && !allMusic.includes(music)) {
  allMusic.push(music);
}

if (music) {
  music.loop = true;
  music.volume = 0.35;
}


  const menu = $("trialDoorMenu");
  const challenge = $("trialChallenge");
  const reward = $("trialReward");
  const finale = $("trialFinale");

  const STORAGE_KEY = "godfatherIntellectualTrialsV2";

  const initialState = {
    completed: [],
    currentTrial: 0,
    finaleStage: 0,
    finished: false
  };

  let state;

  try {
    state = {
      ...initialState,
      ...JSON.parse(localStorage.getItem(STORAGE_KEY) || "{}")
    };
  } catch {
    state = { ...initialState };
  }

  if (!Array.isArray(state.completed)) {
    state.completed = [];
  }

  let stepIndex = 0;
  let transitionPending = false;

  function save() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch (error) {
      console.warn("Could not save trial progress.", error);
    }
  }

  function normalize(value) {
    return String(value)
      .toLowerCase()
      .replace(/[^a-z0-9]/g, "");
  }

  function encodeJungle(text) {
    const vowels = {
      a: "1",
      e: "2",
      i: "3",
      o: "4",
      u: "5"
    };

    return text.toLowerCase().split("").map(character => {
      if (vowels[character]) return vowels[character];

      if (/[a-z]/.test(character)) {
        return character + "a";
      }

      return character;
    }).join("");
  }

  function hidePanels() {
    menu.hidden = true;
    challenge.hidden = true;
    reward.hidden = true;
    finale.hidden = true;
  }

  function playMusic() {
  if (!video.paused) return;

  music.volume = 0.35;

  music.play().catch(() => {
    console.info("Music will begin after user interaction.");
  });
}
  function stopVideo() {
    video.pause();
    video.removeAttribute("src");
    video.load();
    video.hidden = true;
  }

  function stopRoomAudio() {
    stopVideo();
    music.pause();
    music.currentTime = 0;
  }

  function showFeedback(elementId, message) {
    $(elementId).textContent = message;
  }

  const trials = [
    {
      name: "The Trial of Logic",
      symbol: "🧠",
      steps: [
        {
          title: "The Archivist's Cipher",
          text:
            "A language once taught to Enola.\n\n" +
            "A = 1, E = 2, I = 3, O = 4, U = 5.\n" +
            "Every consonant is followed by the letter 'a'.\n\n" +
            "Decode:\n\n" + encodeJungle("bread"),
          answer: "bread",
          success: "Elementary. Even you could manage that."
        },
        {
          title: "The Second Cipher",
          text:
            "The Archivist has prepared another message.\n\n" +
            "Decode:\n\n" + encodeJungle("clever godfather"),
          answer: "clever godfather",
          success: "Your education has not been entirely wasted."
        },
        {
          title: "The Third Cipher",
          text:
            "One final message stands between you and your reward.\n\n" +
            encodeJungle("enola knows everything"),
          answer: "enola knows everything",
          success: "Precisely. Remember that."
        }
      ],
      rewardTitle: "EXHIBIT 001: UNAUTHORIZED FOOTAGE",
      rewardText:
        "We have obtained material that may compromise " +
        "your carefully cultivated reputation.",
      rewardVideo: "intellectualtrials/tomodachi1.mp4"
    },

    {
      name: "The Trial of Strategy",
      symbol: "♟️",
      steps: [
        {
          title: "The Three Cabinets",
          text:
            "Three cabinets stand before you. One contains a key.\n\n" +
            "Exactly ONE inscription is true.\n\n" +
            "CABINET A: The key is in Cabinet B.\n" +
            "CABINET B: The key is not in Cabinet B.\n" +
            "CABINET C: The key is not in Cabinet A.\n\n" +
            "Which cabinet contains the key?",
          options: [
            "Cabinet A",
            "Cabinet B",
            "Cabinet C"
          ],
          answer: "Cabinet A",
          success:
            "A satisfactory deduction. How irritating."
        }
      ],
      rewardTitle: "YOUR MAGNIFICENT REWARD",
      rewardText:
        "After considerable deliberation, " +
        "the Archivist has decided that your reward is...",
      rewardExtra: "ABSOLUTELY NOTHING.",
      rewardVideo: null
    },

    {
      name: "The Trial of Philosophy",
      symbol: "📜",
      steps: [
        {
          title: "The Archivist's Dilemma",
          text:
            "You can preserve either a perfectly accurate " +
            "record of someone's past or their freedom to " +
            "reinvent themselves.\n\n" +
            "Which matters more?",
          options: [
            "Preserving the truth",
            "Allowing reinvention"
          ],
          answer: null,
          success:
            "An interesting answer. The Archivist " +
            "will refrain from judging you. For now."
        },
        {
          title: "A Philosophical Footnote",
          text:
            "A coded instruction has been discovered.\n\n" +
            "Decipher the message:\n\n" +
            encodeJungle("choose curiosity"),
          answer: "choose curiosity",
          success:
            "Curiosity will serve you well later."
        }
      ],
      rewardTitle:
        "EXHIBIT 003: THE SUBJECT'S SECRET CAREER",
      rewardText:
        "Footage of an extraordinary performance " +
        "has been recovered. Your reputation may never recover.",
      rewardVideo: "intellectualtrials/tomodachi2.mp4"
    },

    {
      name: "The Trial of Observation",
      symbol: "🔍",
      steps: [
        {
          title: "The Missing Detail",
          text:
            "Study this sequence carefully:\n\n" +
            "ROSE • KEY • CLOCK • RAVEN • MIRROR\n\n" +
            "Which object occupies the fourth position?",
          options: [
            "Clock",
            "Mirror",
            "Raven",
            "Rose"
          ],
          answer: "Raven",
          success:
            "Your powers of observation remain regrettably intact."
        }
      ],
      rewardTitle:
        "EXHIBIT 004: IRREFUTABLE EVIDENCE",
      rewardText:
        "THIS IS LITERALLY US.\n\n" +
        "Objections will not be entertained.",
      rewardVideo: "intellectualtrials/literallyus.mp4"
    },

    {
      name: "The Trial of Enola",
      symbol: "🥀",
      steps: [
        {
          title: "The Archivist's Question",
          text:
            "After all these rooms, riddles, accusations, " +
            "and exhibits, why do you think Enola built this archive?",
          options: [
            "To torment me for entertainment",
            "To preserve the things that make me myself",
            "Because she is profoundly dramatic",
            "All of the above"
          ],
          answer: "All of the above",
          success:
            "Correct. You are learning."
        }
      ],
      rewardTitle: "THE SEALED LETTER",
      rewardText:
        "A letter from the Archivist, " +
        "reserved for the subject alone.",
      rewardExtra:
        "Godfather,\n\n" +
        "For all the teasing and theatrical accusations, " +
        "I wanted to make something that felt unmistakably yours.\n\n" +
        "Every room holds a little piece of what makes " +
        "you interesting to me.\n\n" +
        "With affection,\nEnola",
      rewardVideo: null
    }
  ];

  const finaleStages = [
    {
      title: "I. The Three Sealed Envelopes",
      text:
        "Three sealed envelopes stand before you.\n\n" +
        "Exactly ONE inscription is true.\n\n" +
        "TRUTH: The confession is in the LIE envelope.\n" +
        "LIE: The confession is in the CONFESSION envelope.\n" +
        "CONFESSION: The confession is not in the LIE envelope.\n\n" +
        "Which envelope contains the confession?",
      options: [
        "TRUTH",
        "LIE",
        "CONFESSION"
      ],
      answer: "LIE",
      success: "The first seal yields."
    },
    {
      title: "II. The Memory That Never Existed",
      text:
        "Which event did NOT occur in this archive?",
      options: [
        "An investigation into Hannigram",
        "A psychological evaluation",
        "A certificate for exemplary behaviour",
        "A musical archive"
      ],
      answer: "A certificate for exemplary behaviour",
      success:
        "How disappointing. Your memory remains functional."
    },
    {
      title: "III. The Archivist's Gambit",
      text:
        "Which statement is false?",
      options: [
        "Enola enjoys teasing Godfather.",
        "Enola created this archive with care.",
        "Enola has never once been dramatic."
      ],
      answer:
        "Enola has never once been dramatic.",
      success:
        "A cruel but accurate assessment."
    },
    {
      title: "IV. The Final Choice",
      text:
        "Two doors remain.\n\n" +
        "CERTAINTY: Leave with everything you have earned.\n" +
        "CURIOSITY: Proceed without any guarantee of a reward.\n\n" +
        "Which do you choose?",
      options: [
        "CERTAINTY",
        "CURIOSITY"
      ],
      answer: "CURIOSITY",
      success:
        "You remembered the lesson."
    },
    {
      title: "V. The Last Cipher",
      text:
        "One final Jungle Language message awaits:\n\n" +
        encodeJungle("the greatest mystery was never you"),
      answer:
        "the greatest mystery was never you",
      success:
        "The final seal has broken."
    }
  ];

  function renderMenu() {
    hidePanels();
    stopVideo();

    menu.hidden = false;
    menu.innerHTML = "";

    playMusic();

    trials.forEach((trial, index) => {
      const unlocked =
        index === 0 ||
        state.completed.includes(index - 1);

      const completed =
        state.completed.includes(index);

      const button = document.createElement("button");
      button.type = "button";
      button.className = "trial-door";
      button.disabled = !unlocked;

      const symbol = document.createElement("span");
      symbol.className = "trial-door-symbol";
      symbol.textContent = trial.symbol;

      const title = document.createElement("h3");
      title.textContent = trial.name;

      const status = document.createElement("p");
      status.textContent = completed
        ? "COMPLETED ✓"
        : unlocked
          ? "ENTER THE TRIAL"
          : "SEALED 🔒";

      const classified = document.createElement("small");
      classified.textContent = "REWARD: CLASSIFIED";

      button.append(symbol, title, status, classified);

      button.addEventListener("click", () => {
        startTrial(index);
      });

      menu.appendChild(button);
    });

    if (state.completed.length === trials.length) {
      const finalButton = document.createElement("button");
      finalButton.type = "button";
      finalButton.className =
        "trial-door trial-final-button";

      finalButton.textContent =
        state.finished
          ? "🗝️ THE GRAND FINALE • COMPLETED"
          : "🗝️ THE GRAND FINALE • UNSEALED";

      finalButton.addEventListener("click", startFinale);

      menu.appendChild(finalButton);
    }
  }

  function startTrial(index) {
    state.currentTrial = index;
    stepIndex = 0;
    transitionPending = false;
    save();
    renderStep();
  }

  function renderStep() {
    hidePanels();
    challenge.hidden = false;
    transitionPending = false;

    const trial = trials[state.currentTrial];
    const step = trial.steps[stepIndex];

    $("trialProgress").textContent =
      `TRIAL ${state.currentTrial + 1} OF 5 • ` +
      `QUESTION ${stepIndex + 1} OF ${trial.steps.length}`;

    $("trialQuestionTitle").textContent = step.title;
    $("trialQuestionText").textContent = step.text;

    showFeedback("trialFeedback", "");

    const choices = $("trialChoices");
    const form = $("trialAnswerForm");

    choices.innerHTML = "";
    choices.hidden = !step.options;
    form.hidden = !!step.options;

    if (step.options) {
      step.options.forEach(option => {
        const button = document.createElement("button");
        button.type = "button";
        button.className = "trial-choice";
        button.textContent = option;

        button.addEventListener("click", () => {
          checkAnswer(option);
        });

        choices.appendChild(button);
      });
    } else {
      $("trialAnswerInput").value = "";
      $("trialAnswerInput").focus();
    }
  }

  function checkAnswer(value) {
    if (transitionPending) return;

    const trial = trials[state.currentTrial];
    const step = trial.steps[stepIndex];

    const correct =
      step.answer === null ||
      normalize(value) === normalize(step.answer);

    if (!correct) {
      showFeedback(
        "trialFeedback",
        "Incorrect, Godfather. How deeply unfortunate. Try again."
      );
      return;
    }

    transitionPending = true;

    showFeedback("trialFeedback", step.success);

    $("trialChoices")
      .querySelectorAll("button")
      .forEach(button => button.disabled = true);

    $("trialAnswerForm").hidden = true;

    setTimeout(() => {
      stepIndex++;

      if (stepIndex < trial.steps.length) {
        renderStep();
      } else {
        revealReward();
      }
    }, 1000);
  }

  $("trialAnswerForm").addEventListener("submit", event => {
    event.preventDefault();
    checkAnswer($("trialAnswerInput").value);
  });

  function revealReward() {
    hidePanels();
    reward.hidden = false;

    const trial = trials[state.currentTrial];

    $("trialRewardTitle").textContent = trial.rewardTitle;
    $("trialRewardDescription").textContent = trial.rewardText;

    const extra = $("trialRewardExtra");
    extra.innerHTML = "";

    if (trial.rewardExtra) {
      const paragraph = document.createElement("p");

      paragraph.className =
        trial.rewardExtra === "ABSOLUTELY NOTHING."
          ? "trial-nothing"
          : "trial-letter";

      paragraph.textContent = trial.rewardExtra;
      extra.appendChild(paragraph);
    }

    stopVideo();

    if (trial.rewardVideo) {
  music.pause();

  video.src = trial.rewardVideo;
  video.hidden = false;
  video.load();

    } else {
      playMusic();
    }

    if (!state.completed.includes(state.currentTrial)) {
      state.completed.push(state.currentTrial);
      save();
    }
  }

  $("trialContinueBtn").addEventListener("click", renderMenu);

  function startFinale() {
    if (state.completed.length !== trials.length) return;

    state.finaleStage = 0;
    save();

    renderFinale();
  }

  function renderFinale() {
    hidePanels();
    stopVideo();
    finale.hidden = false;
    playMusic();

    const stage = finaleStages[state.finaleStage];

    if (!stage) {
      showConfession();
      return;
    }

    $("finaleTitle").textContent = stage.title;
    $("finaleText").textContent = stage.text;
    showFeedback("finaleFeedback", "");

    const choices = $("finaleChoices");
    choices.innerHTML = "";

    if (stage.options) {
      stage.options.forEach(option => {
        const button = document.createElement("button");
        button.type = "button";
        button.className = "trial-choice";
        button.textContent = option;

        button.addEventListener("click", () => {
          answerFinale(option);
        });

        choices.appendChild(button);
      });
    } else {
      const input = document.createElement("input");
      input.type = "text";
      input.className = "trial-answer-input";
      input.placeholder = "Decipher the final message...";

      const button = document.createElement("button");
      button.type = "button";
      button.className = "trial-button";
      button.textContent = "Break the Final Seal";

      button.addEventListener("click", () => {
        answerFinale(input.value);
      });

      input.addEventListener("keydown", event => {
        if (event.key === "Enter") {
          event.preventDefault();
          answerFinale(input.value);
        }
      });

      choices.append(input, button);
    }
  }

  function answerFinale(value) {
    if (transitionPending) return;

    const stage = finaleStages[state.finaleStage];

    if (normalize(value) !== normalize(stage.answer)) {
      showFeedback(
        "finaleFeedback",
        "The seal remains intact. Reconsider your answer."
      );
      return;
    }

    transitionPending = true;

    showFeedback("finaleFeedback", stage.success);

    $("finaleChoices")
      .querySelectorAll("button")
      .forEach(button => button.disabled = true);

    setTimeout(() => {
      state.finaleStage++;
      transitionPending = false;
      save();
      renderFinale();
    }, 1100);
  }

  function showConfession() {
    state.finished = true;
    save();

    $("finaleTitle").textContent =
      "THE ARCHIVIST'S FINAL CONFESSION";

    $("finaleText").textContent =
      "Godfather,\n\n" +
      "The greatest mystery in this archive was never you.\n\n" +
      "It was how to gather all the little things " +
      "I notice about you and turn them into " +
      "something that could show you how much they matter.\n\n" +
      "For all the jokes, accusations, and elaborate trials, " +
      "I hope this place reminds you that you are worth paying attention to.\n\n" +
      "With affection,\nEnola";

    $("finaleChoices").innerHTML = "";

    const button = document.createElement("button");
    button.type = "button";
    button.className = "trial-button";
    button.textContent = "Return to the Five Trials";

    button.addEventListener("click", renderMenu);

    $("finaleChoices").appendChild(button);
  }

  /* =========================================
   OPEN INTELLECTUAL TRIALS
========================================= */

function openTrialRoom() {
  stopAllMusic();

  showScreen(room);

  room.hidden = false;
  room.classList.remove("hidden");

  transitionPending = false;

  renderMenu();
}

/* =========================================
   CONNECT ARCHIVE BUTTON
========================================= */

$("openIntellectualTrialsBtn")?.addEventListener(
  "click",
  openTrialRoom
);

/* =========================================
   CLOSE INTELLECTUAL TRIALS
========================================= */

function closeTrialRoom() {
  // Stop all room audio and videos
  stopRoomAudio();

  // Reset all five trials and the grand finale
  state = {
    completed: [],
    currentTrial: 0,
    finaleStage: 0,
    finished: false
  };

  // Reset temporary progress
  stepIndex = 0;
  transitionPending = false;

  // Remove saved progress
  localStorage.removeItem(STORAGE_KEY);

  // Hide the room
  room.hidden = true;
  room.classList.add("hidden");
}

/* =========================================
   RETURN TO MAIN ARCHIVE
========================================= */

$("trialBackBtn")?.addEventListener("click", () => {
  closeTrialRoom();
  returnToArchive();
});



/* VIDEO AND BACKGROUND MUSIC SYNCHRONIZATION */

video?.addEventListener("play", () => {
  music.pause();
});

video?.addEventListener("pause", () => {
  if (!room.hidden && !video.ended) {
    playMusic();
  }
});

video?.addEventListener("ended", () => {
  if (!room.hidden) {
    playMusic();
  }
});

/* =========================================
   OPTIONAL MUSIC TOGGLE
========================================= */

$("trialMusicToggle")?.addEventListener("click", () => {
  if (music.paused) {
    playMusic();
  } else {
    music.pause();
  }
});

/* =========================================
   GLOBAL ROOM FUNCTIONS
========================================= */

window.openIntellectualTrials = openTrialRoom;
window.closeIntellectualTrials = closeTrialRoom;

})();
/* =========================================
   THE MIRROR
   THE CHAMBER OF REFLECTIONS
========================================= */

(() => {
  "use strict";

  const mirrorScreen = document.getElementById("mirrorScreen");
  const openMirrorBtn = document.getElementById("openMirrorBtn");
  const mirrorBackBtn = document.getElementById("mirrorBackBtn");

  const mirrorEntrance = document.getElementById("mirrorEntrance");
  const mirrorReflection = document.getElementById("mirrorReflection");
  const mirrorFinale = document.getElementById("mirrorFinale");

  const mirrorBeginBtn = document.getElementById("mirrorBeginBtn");
  const mirrorNextBtn = document.getElementById("mirrorNextBtn");
  const mirrorRestartBtn = document.getElementById("mirrorRestartBtn");

  const mirrorProgress = document.getElementById("mirrorProgress");
  const mirrorReflectionTitle =
    document.getElementById("mirrorReflectionTitle");
  const mirrorReflectionSubtitle =
    document.getElementById("mirrorReflectionSubtitle");
  const mirrorReflectionImage =
    document.getElementById("mirrorReflectionImage");

  const mirrorObservationText =
    document.getElementById("mirrorObservationText");
  const mirrorQuestionText =
    document.getElementById("mirrorQuestionText");
  const mirrorAnswerButtons =
    document.getElementById("mirrorAnswerButtons");
  const mirrorAnswerResponse =
    document.getElementById("mirrorAnswerResponse");

  const mirrorMusic = document.getElementById("mirrorMusic");

  if (!mirrorScreen || !openMirrorBtn) {
    console.warn("Mirror HTML elements not found.");
    return;
  }

  /* REGISTER ROOM AND MUSIC */

  if (!screens.includes(mirrorScreen)) {
    screens.push(mirrorScreen);
  }

  if (mirrorMusic && !allMusic.includes(mirrorMusic)) {
    allMusic.push(mirrorMusic);
  }

  mirrorMusic.volume = 0.4;

  /* =========================================
     FIVE REFLECTIONS
  ========================================= */

  const reflections = [
    {
      title: "I. The Intellect",
      subtitle: "The Mind That Refuses to Rest",
      image: "mirror/intellect.jpg",

      observation:
        "Godfather, your curiosity is a rather formidable thing. " +
        "You approach the world as though every conversation " +
        "conceals a philosophical thesis waiting to be uncovered. " +
        "I sometimes wonder whether you have ever encountered " +
        "a simple question without immediately complicating it.",

      question:
        "What do you believe is the greatest danger of possessing " +
        "an exceptionally inquisitive mind?",

      answers: [
        {
          text: "Discovering truths one would rather not know.",
          response:
            "An uncomfortable possibility. Knowledge has never promised comfort."
        },
        {
          text: "Becoming incapable of accepting uncertainty.",
          response:
            "An interesting admission. Not every mystery wishes to be solved."
        },
        {
          text: "Mistaking intelligence for wisdom.",
          response:
            "Perhaps the most dangerous distinction of all."
        }
      ]
    },

    {
      title: "II. The Strategist",
      subtitle: "The Architect of Calculated Decisions",
      image: "mirror/strategist.jpg",

      observation:
        "You possess a remarkable appreciation for strategy, " +
        "discipline, and the architecture of decisions. " +
        "I suspect even your most casual actions have been " +
        "subjected to an unreasonable number of hypothetical outcomes. " +
        "How exhausting it must be to possess such an organised mind.",

      question:
        "When confronted with a decision whose outcome " +
        "cannot be predicted, what matters most?",

      answers: [
        {
          text: "Maintaining control over what remains possible.",
          response:
            "The strategist speaks. Even uncertainty must apparently obey you."
        },
        {
          text: "Accepting that some outcomes cannot be controlled.",
          response:
            "A surprisingly graceful surrender. I shall document it."
        },
        {
          text: "Choosing according to principle rather than certainty.",
          response:
            "A respectable answer. Conviction can be its own form of strategy."
        }
      ]
    },

    {
      title: "III. The Shadow",
      subtitle: "The Contradictions Beneath the Surface",
      image: "mirror/shadow.jpg",

      observation:
        "There is something fascinating about the distance " +
        "between the person one presents and the person one experiences. " +
        "You seem particularly skilled at maintaining that distance. " +
        "Yet contradictions are not necessarily weaknesses. " +
        "Sometimes they are the most honest evidence of complexity.",

      question:
        "Which is more difficult: confronting a truth about yourself " +
        "or allowing someone else to recognise it?",

      answers: [
        {
          text: "Confronting it privately.",
          response:
            "Self-knowledge can be a remarkably unforgiving mirror."
        },
        {
          text: "Allowing another person to see it.",
          response:
            "Vulnerability is rarely as effortless as people pretend."
        },
        {
          text: "Both require different forms of courage.",
          response:
            "A thoughtful distinction. The Archivist approves."
        }
      ]
    },

    {
      title: "IV. The Gentleman",
      subtitle: "The Carefully Cultivated Persona",
      image: "mirror/gentleman.jpg",

      observation:
        "Ah, yes. The gentleman himself. " +
        "An impressive arrangement of composure, elegance, " +
        "intellectual intimidation, and entirely unnecessary mystery. " +
        "I must congratulate you on the dedication required " +
        "to maintain such a theatrical reputation. " +
        "Unfortunately, I have already collected evidence " +
        "that you are occasionally rather adorable.",

      question:
        "Is a carefully constructed persona a form of deception, " +
        "or simply another expression of identity?",

      answers: [
        {
          text: "A form of deception.",
          response:
            "How severe. Even masks can reveal something about their wearers."
        },
        {
          text: "An authentic expression of identity.",
          response:
            "An intriguing defence. The court shall consider it."
        },
        {
          text: "Both, depending on the intention behind it.",
          response:
            "Nuance. How inconveniently intelligent of you."
        }
      ]
    },

    {
      title: "V. The Unmasked Self",
      subtitle: "The Individual Behind the Performance",
      image: "mirror/unmasked.jpg",

      observation:
        "And now we arrive at the reflection I find most interesting. " +
        "Not the intellectual. Not the strategist. " +
        "Not the mysterious gentleman. " +
        "Simply the person who exists beneath all those descriptions. " +
        "The one who laughs, hesitates, contradicts himself, " +
        "and occasionally allows his carefully guarded softness " +
        "to become visible. That person deserves to be seen, too.",

      question:
        "If every title, expectation, and carefully maintained " +
        "identity were removed, what would remain?",

      answers: [
        {
          text: "The choices I have made.",
          response:
            "Then perhaps identity is something we continually create."
        },
        {
          text: "The values I refuse to abandon.",
          response:
            "A foundation that does not require an audience."
        },
        {
          text: "A self still becoming.",
          response:
            "Perhaps that is the most honest reflection of all."
        }
      ]
    }
  ];

  let currentReflection = 0;
  let answered = false;

  /* =========================================
     MUSIC MANAGEMENT
  ========================================= */

  function playMirrorMusic() {
    stopAllMusic();

    mirrorMusic.currentTime = 0;

    mirrorMusic.play().catch(() => {
      console.info("Mirror music awaits user interaction.");
    });
  }

  function stopMirrorMusic() {
    mirrorMusic.pause();
    mirrorMusic.currentTime = 0;
  }

  /* =========================================
     SHOW MIRROR PANEL
  ========================================= */

  function showMirrorPanel(panel) {
    [
      mirrorEntrance,
      mirrorReflection,
      mirrorFinale
    ].forEach(element => {
      element.classList.add("hidden");
    });

    panel.classList.remove("hidden");
    mirrorScreen.scrollTop = 0;
  }

  /* =========================================
     OPEN MIRROR
  ========================================= */

  function openMirror() {
    currentReflection = 0;
    answered = false;

    showScreen(mirrorScreen);
    mirrorScreen.hidden = false;

    showMirrorPanel(mirrorEntrance);
    playMirrorMusic();
  }

  openMirrorBtn.addEventListener("click", openMirror);

  /* =========================================
     BEGIN REFLECTIONS
  ========================================= */

  mirrorBeginBtn.addEventListener("click", () => {
    currentReflection = 0;
    renderReflection();
  });

  /* =========================================
     RENDER REFLECTION
  ========================================= */

  function renderReflection() {
    const reflection = reflections[currentReflection];

    answered = false;

    mirrorProgress.textContent =
      `REFLECTION ${currentReflection + 1} OF ${reflections.length}`;

    mirrorReflectionTitle.textContent = reflection.title;
    mirrorReflectionSubtitle.textContent = reflection.subtitle;

    mirrorReflectionImage.src = reflection.image;
    mirrorReflectionImage.alt = reflection.title;

    mirrorObservationText.textContent = reflection.observation;
    mirrorQuestionText.textContent = reflection.question;

    mirrorAnswerButtons.innerHTML = "";
    mirrorAnswerResponse.textContent = "";

    mirrorNextBtn.classList.add("hidden");

    reflection.answers.forEach(answer => {
      const button = document.createElement("button");

      button.type = "button";
      button.className = "mirror-answer-button";
      button.textContent = answer.text;

      button.addEventListener("click", () => {
        if (answered) return;

        answered = true;

        mirrorAnswerButtons
          .querySelectorAll("button")
          .forEach(item => {
            item.disabled = true;
          });

        mirrorAnswerResponse.textContent = answer.response;

        mirrorNextBtn.classList.remove("hidden");

        mirrorNextBtn.textContent =
          currentReflection === reflections.length - 1
            ? "REVEAL THE FINAL REFLECTION →"
            : "PROCEED TO THE NEXT REFLECTION →";
      });

      mirrorAnswerButtons.appendChild(button);
    });

    showMirrorPanel(mirrorReflection);
  }

  /* =========================================
     NEXT REFLECTION
  ========================================= */

  mirrorNextBtn.addEventListener("click", () => {
    if (!answered) return;

    currentReflection++;

    if (currentReflection < reflections.length) {
      renderReflection();
    } else {
      showMirrorPanel(mirrorFinale);
    }
  });

  /* =========================================
     RESTART MIRROR
  ========================================= */

  mirrorRestartBtn.addEventListener("click", () => {
    currentReflection = 0;
    answered = false;

    showMirrorPanel(mirrorEntrance);
  });

  /* =========================================
     RETURN TO ARCHIVE
  ========================================= */

  mirrorBackBtn.addEventListener("click", () => {
    stopMirrorMusic();

    currentReflection = 0;
    answered = false;

    returnToArchive();
  });

  /* =========================================
     END OF THE MIRROR
  ========================================= */

})();
/* =========================================
   SEALED CORRESPONDENCE
   SEVEN LETTERS, SEVEN SECRETS
========================================= */

(() => {
  "use strict";

  const $ = id => document.getElementById(id);

  const screen = $("correspondenceScreen");
  const openBtn = $("openCorrespondenceBtn");
  const backBtn = $("correspondenceBackBtn");

  const entrance = $("correspondenceEntrance");
  const collection = $("correspondenceCollection");
  const letterPanel = $("correspondenceLetter");
  const finale = $("correspondenceFinale");

  const beginBtn = $("correspondenceBeginBtn");
  const returnBtn = $("correspondenceReturnBtn");
  const closeLetterBtn = $("correspondenceCloseLetterBtn");
  const finalBackBtn = $("correspondenceFinalBackBtn");

  const gallery = $("correspondenceEnvelopeGallery");
  const progress = $("correspondenceProgress");

  const letterNumber = $("correspondenceLetterNumber");
  const letterTitle = $("correspondenceLetterTitle");
  const letterContent = $("correspondenceLetterContent");
  const finalLetter = $("correspondenceFinalLetter");

  const music = $("correspondenceMusic");

  if (!screen || !openBtn || !music) {
    console.warn("Sealed Correspondence elements are missing.");
    return;
  }

  /* REGISTER ROOM AND MUSIC */

  if (!screens.includes(screen)) {
    screens.push(screen);
  }

  if (!allMusic.includes(music)) {
    allMusic.push(music);
  }

  music.volume = 0.4;

  /* =========================================
     SEVEN LETTERS
  ========================================= */

  const letters = [
    {
      title: "The First Impression",
      image: "sealedcorrespondence/envelope1.jpg",
      paragraphs: [
        "Godfather,",
        "I cannot claim to have understood you immediately. In fact, I suspect understanding you was never going to be a particularly straightforward thing at all and thought we'd never actually click.",
        "You possessed a rather sternstrict personality, and to be honest, it made me think you were just a boring old grandpa, haha, sorry.",
        "Naturally, I gave up at some point, after you ignored my message and left me on delivered after finding my real age!!, but then i grew curious later on.",
        "I did not yet know how many conversations, ridiculous accusations, and unexpected moments would follow.",
        "But I remember thinking that you were someone not worth getting to know.",
        "How inconveniently correct I turned out to be, cus it turns out you are'nt actually a boring old grandpa!, you're a cool one, but still a grandpa of course ."
      ]
    },
    {
      title: "The Curious Gentleman",
      image: "sealedcorrespondence/envelope2.jpg",
      paragraphs: [
        "My Dear Intellectual Menace,",
        "There is something deeply amusing about the way your mind works.",
        "A perfectly ordinary subject becomes an investigation. A simple question becomes a philosophical inquiry. A casual conversation becomes an academic symposium.",
        "I sometimes wonder whether your thoughts ever agree to remain quiet.",
        "But I admire that curiosity more than I tease you for it.",
        "You remind me that there is always another perspective to consider, another question to ask, another layer beneath the obvious.",
        "Although I reserve the right to complain when you turn a five-minute conversation into a dissertation or refuse to actually tell me and keep beating around the bush."
      ]
    },
    {
      title: "The Things I Notice",
      image: "sealedcorrespondence/envelope3.jpg",
      paragraphs: [
        "Godfather,",
        "You may believe yourself to be an exceptionally mysterious individual.",
        "Unfortunately for you, I pay attention.",
        "I notice your enthusiasm when something genuinely interests you. I notice the care you put into your words. I notice how seriously you take the things that matter to you.",
        "And I notice the smaller moments, too.",
        "The moments when your composure slips just enough to reveal something softer, warmer, and wonderfully human.",
        "I notice the moments when your curiosity leads you to ask questions that are not merely intellectual, but deeply personal.",
        "I also always notice what you listen to on discord, and sometimes jot them down to listen to later, kinda creepy i know",
        "You needn't explain every part of yourself for it to be worth noticing.",
        "Some things are memorable precisely because they are small."
      ]
    },
    {
      title: "An Official Complaint",
      image: "sealedcorrespondence/envelope4.jpg",
      paragraphs: [
        "TO THE HONOURABLE GODFATHER,",
        "This letter constitutes a formal complaint regarding your continued commitment to being unnecessarily complicated.",
        "It's also to complain about the times you can be darn mean to me or cold!",
        "And complain about the times when we go silent for days and you NEVER text first, it makes me look like I'm the only one affected...",
        "And also to complain about the times you make me feel jelous!, i cry when im jelous by the way!(¬⤙¬ꐦ)",
        "I better see some improvemnt after you finish reading this!",
        "Yours truly, Enola.",
      ]
    },
    {
      title: "The Unspoken Things",
      image: "sealedcorrespondence/envelope5.jpg",
      paragraphs: [
        "Godfather,",
        "For all my teasing, there are certain things I find easier to write than to say.",
        "I appreciate your presence in my life, but dont get the wrong idea or anything! (💢,,>﹏<,,) b-baka!.",
        "Not because every conversation must be profound, or because every moment must become something extraordinary.",
        "But because even the ordinary moments have a way of becoming memorable.",
        "I hope you know that your thoughts are worth hearing, your feelings are worth respecting, and your company is genuinely appreciated.",
        "I may disguise such sentiments beneath ridiculous accusations and theatrical nonsense.",
        "But that does not make them any less sincere."
      ]
    },
    {
      title: "The Gentleman Behind the Mask",
      image: "sealedcorrespondence/envelope6.jpg",
      paragraphs: [
        "My Dear Godfather,",
        "I know you enjoy your reputation as a mysterious and intellectually formidable gentleman.",
        "And I must admit, the performance is impressive.",
        "But I have never believed that a person can be understood entirely through the image they present.",
        "Its funny sometimes seeing others scared of you or afraid to confront you.",
        "IF anything I find your intimidation hot, really really hot, heh.",
        "but of course they dont see it that way, only I do because i see the cute side of you!.",
        "sometimes or almost everytime i talk with new people i find myself acting and talking like you with them with the same or similar mannerism.",
        "I find the person behind it quite interesting enough that i had to copy it."
      ]
    }
  ];

  const finalParagraphs = [
    "Godfather,",
    "If you have reached this letter, then you have endured six entire documents concerning your person.",
    "An impressive demonstration of patience. Or vanity. I have yet to determine which.",
    "Theres also something from you that rubbed off on me, everytime i type, anywhere, I do'nt really use texting abbreviations anymore, it even makes me feel weird when i try to, and i think its your fault!, but at the same time I kinda like it so thanks a lot!",
    "even though you make me angry or sad, which you do a lot, I still find myself lit up everytime I see your name pop up on my screen",
    "And hey!, it really hurts me a lot when you just react to my messages when I'm expecting a message!٩(ˋᗣˊ*)و",
    "With affection, admiration, and a truly unreasonable amount of teasing,",
    "Your favourite kitty, Enola. 🥀"
  ];

  let openedLetters = new Set();

  /* =========================================
     PANEL NAVIGATION
  ========================================= */

  function showPanel(panel) {
    [entrance, collection, letterPanel, finale].forEach(item => {
      item.classList.add("hidden");
    });

    panel.classList.remove("hidden");
    screen.scrollTop = 0;
  }

  /* =========================================
     MUSIC
  ========================================= */

  function startMusic() {
    stopAllMusic();

    music.currentTime = 0;

    music.play().catch(() => {
      console.info("Correspondence music awaits interaction.");
    });
  }

  function stopMusic() {
    music.pause();
    music.currentTime = 0;
  }

  /* =========================================
     CREATE LETTER CONTENT
  ========================================= */

  function fillLetter(container, paragraphs) {
    container.innerHTML = "";

    paragraphs.forEach((text, index) => {
      const paragraph = document.createElement("p");
      paragraph.textContent = text;

      if (index === paragraphs.length - 1) {
        paragraph.classList.add("signature");
      }

      container.appendChild(paragraph);
    });
  }

  /* =========================================
     RENDER ENVELOPES
  ========================================= */

  function renderEnvelopes() {
    gallery.innerHTML = "";

    progress.textContent =
      `${openedLetters.size} OF 6 LETTERS EXAMINED`;

    letters.forEach((letter, index) => {
      const button = document.createElement("button");
      button.type = "button";
      button.className = "correspondence-envelope-card";

      if (openedLetters.has(index)) {
        button.classList.add("opened");
      }

      const image = document.createElement("img");
      image.src = letter.image;
      image.alt = `Sealed envelope ${index + 1}`;
      image.loading = "lazy";

      const title = document.createElement("span");
      title.className = "correspondence-envelope-title";
      title.textContent = letter.title;

      const status = document.createElement("span");
      status.className = "correspondence-envelope-status";
      status.textContent = openedLetters.has(index)
        ? "SEAL BROKEN ✓"
        : "BREAK THE SEAL";

      button.append(image, title, status);

      button.addEventListener("click", () => {
        openLetter(index);
      });

      gallery.appendChild(button);
    });

    /* SEVENTH ENVELOPE */

    const unlocked = openedLetters.size === letters.length;

    const finalButton = document.createElement("button");
    finalButton.type = "button";
    finalButton.className = "correspondence-envelope-card";

    finalButton.disabled = !unlocked;

    const finalImage = document.createElement("img");
    finalImage.src = "sealedcorrespondence/envelope7.jpg";
    finalImage.alt = "The final sealed envelope";
    finalImage.loading = "lazy";

    const finalTitle = document.createElement("span");
    finalTitle.className = "correspondence-envelope-title";
    finalTitle.textContent = "The Final Correspondence";

    const finalStatus = document.createElement("span");
    finalStatus.className = "correspondence-envelope-status";
    finalStatus.textContent = unlocked
      ? "THE FINAL SEAL IS READY"
      : "LOCKED UNTIL SIX LETTERS ARE READ";

    finalButton.append(finalImage, finalTitle, finalStatus);

    finalButton.addEventListener("click", () => {
      if (!unlocked) return;

      fillLetter(finalLetter, finalParagraphs);
      showPanel(finale);
    });

    gallery.appendChild(finalButton);
  }

  /* =========================================
     OPEN LETTER
  ========================================= */

  function openLetter(index) {
    const letter = letters[index];

    openedLetters.add(index);

    letterNumber.textContent =
      `PRIVATE CORRESPONDENCE ${String(index + 1).padStart(2, "0")}`;

    letterTitle.textContent = letter.title;

    fillLetter(letterContent, letter.paragraphs);

    showPanel(letterPanel);
  }

  /* =========================================
     OPEN ROOM
  ========================================= */

  openBtn.addEventListener("click", () => {
    openedLetters = new Set();

    showScreen(screen);
    screen.hidden = false;

    showPanel(entrance);
    startMusic();
  });

  /* =========================================
     BEGIN COLLECTION
  ========================================= */

  beginBtn.addEventListener("click", () => {
    renderEnvelopes();
    showPanel(collection);
  });

  /* =========================================
     RETURN TO LETTERS
  ========================================= */

  function returnToLetters() {
    renderEnvelopes();
    showPanel(collection);
  }

  returnBtn.addEventListener("click", returnToLetters);
  closeLetterBtn.addEventListener("click", returnToLetters);
  finalBackBtn.addEventListener("click", returnToLetters);

  /* =========================================
     RETURN TO ARCHIVE
  ========================================= */

  backBtn.addEventListener("click", () => {
    stopMusic();
    openedLetters = new Set();

    returnToArchive();
  });

  /* =========================================
     END OF SEALED CORRESPONDENCE
  ========================================= */

})();
/* =========================================
   THE FORBIDDEN GALLERY
   COMPLETE CORRECTED JAVASCRIPT
========================================= */

(() => {
  "use strict";

  const $ = id => document.getElementById(id);

  /* =========================================
     ELEMENTS
  ========================================= */

  const screen = $("forbiddenGalleryScreen");
  const openBtn = $("openForbiddenGalleryBtn");
  const backBtn = $("forbiddenBackBtn");

  const entrance = $("forbiddenEntrance");
  const collectionsPanel = $("forbiddenCollections");
  const exhibitsPanel = $("forbiddenExhibits");
  const finale = $("forbiddenFinale");

  const beginBtn = $("forbiddenBeginBtn");
  const collectionGallery = $("forbiddenCollectionGallery");
  const exhibitGallery = $("forbiddenExhibitGallery");

  const progress = $("forbiddenProgress");
  const exhibitEyebrow = $("forbiddenExhibitEyebrow");
  const exhibitTitle = $("forbiddenExhibitTitle");
  const exhibitDescription = $("forbiddenExhibitDescription");

  const collectionsBackBtn = $("forbiddenCollectionsBackBtn");
  const finalBackBtn = $("forbiddenFinalBackBtn");

  const modal = $("forbiddenModal");
  const modalClose = $("forbiddenModalClose");
  const modalTitle = $("forbiddenModalTitle");
  const modalImage = $("forbiddenModalImage");
  const modalCaption = $("forbiddenModalCaption");

  const music = $("forbiddenMusic");

  if (!screen || !openBtn || !music) {
    console.warn("Forbidden Gallery HTML elements are missing.");
    return;
  }

  /* =========================================
     REGISTER SCREEN AND MUSIC
  ========================================= */

  if (!screens.includes(screen)) {
    screens.push(screen);
  }

  if (!allMusic.includes(music)) {
    allMusic.push(music);
  }

  music.volume = 0.45;
  music.loop = true;

  /* =========================================
     COLLECTION DATA
  ========================================= */

  const collections = [
    {
      key: "curiosities",
      title: "The Cabinet of Curiosities",
      icon: "🔍",
      description:
        "A collection of peculiar objects that seem " +
        "suspiciously appropriate for Godfather.",
      prefix: "curiosity",
      captions: [
        "An anatomical curiosity. Naturally, I thought of your fascination with the human mind.",
        "An antique timepiece.",
        "A manuscript and a skull. Your idea of a perfectly ordinary afternoon, I presume.",
        "A cabinet of curiosities."
      ]
    },
    {
      key: "affection",
      title: "The Evidence of Affection",
      icon: "🥀",
      description:
        "A series of exhibits that could be us " +
        "but you keep denying for some reason.",
      prefix: "affection",
      captions: [
        "This could be us but you keep playing hard to get.",
        "Two figures standing together. I shall refrain from explaining the symbolism. For now.",
        "Two candles burning side by side. just like our burning passions for each other.",
        "An antique love letter and a rose.you could take an advice from this and write me a digital love letter with a digital rose."
      ]
    },
    {
      key: "unfortunate",
      title: "The Unfortunate Exhibits",
      icon: "🎭",
      description:
        "Evidence that the subject's intimidating " +
        "reputation may be beyond repair.",
      prefix: "unfortunate",
      captions: [
        "A deeply offended cat. An astonishingly accurate representation of your response to my nonsense.",
        "A gothic meme. hahhhahhahah very funny right!?",
        "A dramatic painting. Your reaction when I accuse you of being secretly affectionate.",
        "An unfortunate discovery. I saw this and immediately thought of you, every hannibal photo reminds me of you"
      ]
    },
    {
      key: "aesthetic",
      title: "The Dark Aesthetic Collection",
      icon: "🖤",
      description:
        "An examination of the subject's " +
        "unnecessarily magnificent taste.",
      prefix: "aesthetic",
      captions: [
        "A gothic cathedral. Naturally, your preferred architecture must look capable of hosting a dramatic confession.",
        "A dark Victorian library. I suspect you would consider this a perfectly reasonable living room.",
        "An ornate throne. Your Majesty.",
        "A candlelit corridor. Somewhere, an unnecessarily mysterious gentleman is preparing a monologue."
      ]
    },
    {
      key: "restricted",
      title: "The Restricted Collection",
      icon: "🩸",
      description:
        "The final cabinet. Its contents are reserved " +
        "for the exceptionally curious.Just afew poems, they're terrible I know!",
      prefix: "restricted",
      captions: [
        "A locked door. Some mysteries are worth opening, even when they refuse to explain themselves.",
        "A sealed letter. Not every sentiment requires an audience, but some deserve to be preserved.",
        "An antique key. Consider this permission to be curious without needing to know what comes next. oh and the key to my heart too heh",
        "A rose beneath glass. Some things are precious not because they are perfect, but because someone chose to remember them."
      ]
    }
  ];

  /* =========================================
     STATE
  ========================================= */

  let visitedCollections = new Set();
  let viewedRestrictedExhibits = new Set();

  let currentCollection = null;
  let lastFocusedElement = null;
  let finaleShown = false;

  /* =========================================
     PANEL NAVIGATION
  ========================================= */

  function showPanel(panel) {
    [
      entrance,
      collectionsPanel,
      exhibitsPanel,
      finale
    ].forEach(item => {
      item.classList.add("hidden");
    });

    panel.classList.remove("hidden");
    screen.scrollTop = 0;
  }

  /* =========================================
     MUSIC MANAGEMENT
  ========================================= */

  function startMusic() {
    stopAllMusic();

    music.currentTime = 0;

    music.play().catch(() => {
      console.info("Forbidden Gallery music awaits interaction.");
    });
  }

  function stopMusic() {
    music.pause();
    music.currentTime = 0;
  }

  /* =========================================
     RENDER COLLECTION DOORS
  ========================================= */

  function renderCollections() {
    collectionGallery.innerHTML = "";

    progress.textContent =
      `${visitedCollections.size} OF 4 COLLECTIONS EXAMINED`;

    collections.forEach((collection, index) => {
      const restricted = index === 4;
      const unlocked =
        !restricted || visitedCollections.size === 4;

      const button = document.createElement("button");
      button.type = "button";
      button.className = "forbidden-collection-card";
      button.disabled = !unlocked;

      const icon = document.createElement("span");
      icon.className = "forbidden-collection-icon";
      icon.textContent = collection.icon;

      const title = document.createElement("span");
      title.className = "forbidden-collection-title";
      title.textContent = collection.title;

      const description = document.createElement("span");
      description.className =
        "forbidden-collection-description";
      description.textContent = collection.description;

      const status = document.createElement("span");
      status.className = "forbidden-collection-status";

      if (restricted) {
        status.textContent = unlocked
          ? "RESTRICTED ACCESS GRANTED"
          : "SEALED UNTIL FOUR COLLECTIONS ARE EXAMINED";
      } else {
        status.textContent = visitedCollections.has(collection.key)
          ? "EXAMINED ✓"
          : "ENTER COLLECTION";
      }

      button.append(icon, title, description, status);

      button.addEventListener("click", () => {
        openCollection(index);
      });

      collectionGallery.appendChild(button);
    });
  }

  /* =========================================
     OPEN COLLECTION
  ========================================= */

  function openCollection(index) {
    const collection = collections[index];

    if (!collection) return;

    if (
      collection.key === "restricted" &&
      visitedCollections.size < 4
    ) {
      return;
    }

    currentCollection = collection;

    if (collection.key !== "restricted") {
      visitedCollections.add(collection.key);
    }

    exhibitEyebrow.textContent =
      `CLASSIFIED COLLECTION ${String(index + 1).padStart(2, "0")}`;

    exhibitTitle.textContent = collection.title;
    exhibitDescription.textContent = collection.description;

    renderExhibits();
    showPanel(exhibitsPanel);
  }

  /* =========================================
     RENDER FOUR EXHIBITS
  ========================================= */

  function renderExhibits() {
    exhibitGallery.innerHTML = "";

    for (let i = 1; i <= 4; i++) {
      const card = document.createElement("button");
      card.type = "button";
      card.className = "forbidden-exhibit-card";

      const image = document.createElement("img");

      image.src =
        `forbiddengallery/${currentCollection.prefix}${i}.jpg`;

      image.alt =
        `${currentCollection.title}, exhibit ${i}`;

      image.loading = "lazy";

      const label = document.createElement("span");
      label.className = "forbidden-exhibit-label";
      label.textContent =
        `EXHIBIT ${String(i).padStart(2, "0")}`;

      card.append(image, label);

      card.addEventListener("click", () => {
        if (currentCollection.key === "restricted") {
          viewedRestrictedExhibits.add(i);
        }

        openModal(i);
      });

      exhibitGallery.appendChild(card);
    }
  }

  /* =========================================
     ENLARGED EXHIBIT MODAL
  ========================================= */

  function openModal(index) {
    lastFocusedElement = document.activeElement;

    modalTitle.textContent =
      `${currentCollection.title} · Exhibit ${index}`;

    modalImage.src =
      `forbiddengallery/${currentCollection.prefix}${index}.jpg`;

    modalImage.alt =
      `${currentCollection.title}, exhibit ${index}`;

    modalCaption.textContent =
      currentCollection.captions[index - 1];

    modal.classList.remove("hidden");
    modalClose.focus();
  }

  function closeModal() {
    if (modal.classList.contains("hidden")) return;

    modal.classList.add("hidden");

    if (lastFocusedElement) {
      lastFocusedElement.focus();
    }

    if (
      currentCollection?.key === "restricted" &&
      viewedRestrictedExhibits.size === 4 &&
      !finaleShown
    ) {
      finaleShown = true;
      showPanel(finale);
    }
  }

  modalClose.addEventListener("click", closeModal);

  modal.addEventListener("click", event => {
    if (event.target === modal) {
      closeModal();
    }
  });

  document.addEventListener("keydown", event => {
    if (
      event.key === "Escape" &&
      !modal.classList.contains("hidden")
    ) {
      closeModal();
    }
  });

  /* =========================================
     RETURN TO COLLECTIONS
  ========================================= */

  function returnToCollections() {
    if (!modal.classList.contains("hidden")) {
      modal.classList.add("hidden");
    }

    renderCollections();
    showPanel(collectionsPanel);
  }

  collectionsBackBtn.addEventListener(
    "click",
    returnToCollections
  );

  finalBackBtn.addEventListener(
    "click",
    returnToCollections
  );

  /* =========================================
     OPEN GALLERY
  ========================================= */

  openBtn.addEventListener("click", () => {
    visitedCollections = new Set();
    viewedRestrictedExhibits = new Set();

    currentCollection = null;
    finaleShown = false;

    showScreen(screen);
    screen.hidden = false;

    showPanel(entrance);
    startMusic();
  });

  /* =========================================
     BEGIN EXAMINATION
  ========================================= */

  beginBtn.addEventListener("click", () => {
    renderCollections();
    showPanel(collectionsPanel);
  });

  /* =========================================
     RETURN TO ARCHIVE
  ========================================= */

  backBtn.addEventListener("click", () => {
    stopMusic();

    visitedCollections = new Set();
    viewedRestrictedExhibits = new Set();

    currentCollection = null;
    finaleShown = false;

    modal.classList.add("hidden");

    returnToArchive();
  });

  /* =========================================
     END OF THE FORBIDDEN GALLERY
  ========================================= */

})();
/* =========================================
   THE GENTLEMAN'S LITERARY LIBRARY
   COMPLETE INTERACTIVE JAVASCRIPT
========================================= */

(() => {
  "use strict";

  const $ = id => document.getElementById(id);

  const screen = $("literaryLibraryScreen");
  const openBtn = $("openLiteraryLibraryBtn");
  const backBtn = $("literaryBackBtn");
  const music = $("literaryMusic");

  if (!screen || !openBtn || !music) {
    console.warn("Literary Library elements are missing.");
    return;
  }

  const entrance = $("literaryEntrance");
  const main = $("literaryMain");
  const shelfScreen = $("literaryShelfScreen");
  const detectiveScreen = $("literaryDetectiveScreen");
  const secretScreen = $("literarySecretScreen");

  const beginBtn = $("literaryBeginBtn");
  const shelfMenu = $("literaryShelfMenu");
  const shelfBackBtn = $("literaryShelfBackBtn");
  const shelfEyebrow = $("literaryShelfEyebrow");
  const shelfTitle = $("literaryShelfTitle");
  const shelfDescription = $("literaryShelfDescription");
  const bookShelf = $("literaryBookShelf");
  const search = $("literarySearch");
  const emptyMessage = $("literaryEmptyMessage");

  const modal = $("literaryBookModal");
  const modalClose = $("literaryModalClose");
  const modalTitle = $("literaryModalTitle");
  const modalAuthor = $("literaryModalAuthor");
  const modalClassification = $("literaryModalClassification");
  const modalCommentary = $("literaryModalCommentary");

  const randomBtn = $("literaryRandomBtn");
  const detectiveBtn = $("literaryDetectiveBtn");
  const detectiveBackBtn = $("literaryDetectiveBackBtn");
  const questionPanel = $("literaryDetectiveQuestionPanel");
  const questionProgress = $("literaryDetectiveProgress");
  const questionTitle = $("literaryDetectiveQuestion");
  const answerContainer = $("literaryDetectiveAnswers");
  const feedback = $("literaryDetectiveFeedback");
  const resultPanel = $("literaryDetectiveResult");
  const scoreDisplay = $("literaryDetectiveScore");
  const verdictDisplay = $("literaryDetectiveVerdict");
  const detectiveRestartBtn = $("literaryDetectiveRestartBtn");

  const secretBtn = $("literarySecretBtn");
  const secretStatus = $("literarySecretStatus");
  const secretBackBtn = $("literarySecretBackBtn");

  /* =========================================
     REGISTER SCREEN AND MUSIC
  ========================================= */

  if (!screens.includes(screen)) {
    screens.push(screen);
  }

  if (!allMusic.includes(music)) {
    allMusic.push(music);
  }

  music.volume = 0.4;
  music.loop = true;

  /* =========================================
     ALL 52 BOOKS
     ORIGINAL CLASSIFICATIONS AND ORDER
  ========================================= */

  const literaryCollections = [
    {
      name: "Fiction: Tier I",
      description: "The highest classification of the subject's fiction collection.",
      books: [
        ["Hannibal", "Thomas Harris"],
        ["All Tomorrows", "C. M. Kosemen"],
        ["Reverend Insanity", "Gu Zhen Ren"],
        ["Brave New World", "Aldous Huxley"],
        ["The Picture of Dorian Gray", "Oscar Wilde"],
        ["The Silence of the Lambs", "Thomas Harris"],
        ["The Count of Monte Cristo", "Alexandre Dumas"],
        ["Perfume: The Story of a Murderer", "Patrick Süskind"],
        ["I Have No Mouth, and I Must Scream", "Harlan Ellison"],
        ["The King in Yellow", "Robert W. Chambers"],
        ["The Strange Case of Dr. Jekyll and Mr. Hyde", "Robert Louis Stevenson"]
      ]
    },
    {
      name: "Fiction: Tier II",
      description: "The second classification, preserved according to Godfather's original catalogue.",
      books: [
        ["Tao Te Ching", "Lao Tzu"],
        ["Win the Crowd", "Steven Cohen"],
        ["Spy the Lie", "Philip Houston, Michael Floyd, and Susan Carnicero"],
        ["Wired Differently", "Anonymous"],
        ["How to Win Every Argument", "Madsen Pirie"],
        ["The Art of Being Right", "Arthur Schopenhauer"],
        ["A Rulebook for Arguments", "Anthony Weston"]
      ]
    },
    {
      name: "Non-Fiction: Tier I",
      description: "Strategy, psychology, philosophy, history, and intellectual inquiry.",
      books: [
        ["Daily Laws", "Robert Greene"],
        ["The Prince", "Niccolò Machiavelli"],
        ["Lessons of History", "Will Durant"],
        ["48 Laws of Power", "Robert Greene"],
        ["33 Strategies of War", "Robert Greene"],
        ["The Art of Seduction", "Robert Greene"],
        ["The Syntax of Love", "Alexander Afanasyev"],
        ["Man's Search for Meaning", "Viktor E. Frankl"],
        ["Sherlock Holmes Handbook", "Ransom Riggs"],
        ["The Laws of Human Nature", "Robert Greene"],
        ["Existentialism Is Humanism", "Jean-Paul Sartre"],
        ["Bobby Fischer Teaches Chess", "Bobby Fischer"],
        ["The Art of Worldly Wisdom", "Baltasar Gracián"],
        ["How to Read a Person Like a Book", "Gerard I. Nierenberg"],
        ["Influence: The Psychology of Persuasion", "Robert Cialdini"],
        ["Mastermind: How to Think Like Sherlock Holmes", "Maria Konnikova"],
        ["The Thirty-Six Strategies of Ancient China", "Stefan H. Verstappen"],
        ["How to Read a Book", "Mortimer Adler"]
      ]
    },
    {
      name: "Non-Fiction: Tier II",
      description: "The final classification of the subject's personal literary inventory.",
      books: [
        ["1984", "George Orwell"],
        ["The Trial", "Franz Kafka"],
        ["The Stranger", "Albert Camus"],
        ["Metamorphosis", "Franz Kafka"],
        ["Fahrenheit 451", "Ray Bradbury"],
        ["No Longer Human", "Osamu Dazai"],
        ["The Secret History", "Donna Tartt"],
        ["Silver Blaze", "Arthur Conan Doyle"],
        ["American Psycho", "Bret Easton Ellis"],
        ["The Moustache", "Emmanuel Carrère"],
        ["The Story of an Hour", "Kate Chopin"],
        ["A Study in Scarlet", "Arthur Conan Doyle"],
        ["The Speckled Band", "Arthur Conan Doyle"],
        ["The Final Problem", "Arthur Conan Doyle"],
        ["The Norwood Builder", "Arthur Conan Doyle"],
        ["The Hound of the Baskervilles", "Arthur Conan Doyle"]
      ]
    }
  ];

  const allBooks = literaryCollections.flatMap((collection, shelfIndex) =>
    collection.books.map(([title, author], bookIndex) => ({
      title,
      author,
      shelfIndex,
      bookIndex,
      classification: collection.name
    }))
  );

  /* =========================================
     STATE
  ========================================= */

  let visitedShelves = new Set();
  let currentShelf = 0;
  let lastFocusedElement = null;

  let detectiveQuestions = [];
  let detectiveIndex = 0;
  let detectiveScore = 0;
  let detectivePending = false;
  let detectiveTimer = null;

  const bookColours = [
    "#5c0a18",
    "#271327",
    "#18342d",
    "#26334d",
    "#543421",
    "#491d31",
    "#272727",
    "#614024",
    "#3c1730",
    "#233c39"
  ];

  /* =========================================
     PANEL NAVIGATION
  ========================================= */

  function showPanel(panel) {
    [entrance, main, shelfScreen, detectiveScreen, secretScreen]
      .forEach(item => item.classList.add("hidden"));

    panel.classList.remove("hidden");
    screen.scrollTop = 0;
  }

  /* =========================================
     MUSIC
  ========================================= */

  function startMusic() {
    stopAllMusic();

    music.currentTime = 0;

    music.play().catch(() => {
      console.info("Literary music awaits user interaction.");
    });
  }

  function stopMusic() {
    music.pause();
    music.currentTime = 0;
  }

  /* =========================================
     SECRET BOOK STATUS
  ========================================= */

  function updateSecret() {
    const unlocked =
      visitedShelves.size === literaryCollections.length;

    secretBtn.disabled = !unlocked;

    secretStatus.textContent = unlocked
      ? "THE FINAL VOLUME IS UNSEALED"
      : `${visitedShelves.size} OF 4 SHELVES EXAMINED`;
  }

  /* =========================================
     RENDER FOUR SHELVES
  ========================================= */

  function renderShelfMenu() {
    shelfMenu.innerHTML = "";

    literaryCollections.forEach((collection, index) => {
      const button = document.createElement("button");
      button.type = "button";
      button.className = "literary-shelf-card";

      const title = document.createElement("h3");
      title.textContent = collection.name;

      const description = document.createElement("p");
      description.textContent = collection.description;

      const count = document.createElement("span");
      count.className = "literary-shelf-count";

      count.textContent =
        `${collection.books.length} VOLUMES · ` +
        (visitedShelves.has(index) ? "EXAMINED ✓" : "UNEXPLORED");

      button.append(title, description, count);

      button.addEventListener("click", () => {
        openShelf(index);
      });

      shelfMenu.appendChild(button);
    });

    updateSecret();
  }

  /* =========================================
     OPEN BOOKSHELF
  ========================================= */

  function openShelf(index) {
    currentShelf = index;
    visitedShelves.add(index);

    const collection = literaryCollections[index];

    shelfEyebrow.textContent =
      `CLASSIFICATION ${index + 1} OF 4`;

    shelfTitle.textContent = collection.name;
    shelfDescription.textContent = collection.description;

    search.value = "";

    renderBooks();
    showPanel(shelfScreen);
  }

  /* =========================================
     RENDER VIRTUAL BOOK SPINES
  ========================================= */

  function renderBooks() {
    bookShelf.innerHTML = "";

    const query = search.value.trim().toLowerCase();

    const collection = literaryCollections[currentShelf];

    const matching = collection.books
      .map(([title, author], index) => ({
        title,
        author,
        index
      }))
      .filter(book =>
        `${book.title} ${book.author}`
          .toLowerCase()
          .includes(query)
      );

    emptyMessage.classList.toggle(
      "hidden",
      matching.length > 0
    );

    matching.forEach(book => {
      const button = document.createElement("button");
      button.type = "button";
      button.className = "literary-book";

      const colourIndex =
        (book.index + currentShelf * 3) % bookColours.length;

      button.style.setProperty(
        "--book-color",
        bookColours[colourIndex]
      );

      button.style.setProperty(
        "--book-height",
        `${210 + ((book.index * 17) % 85)}px`
      );

      const title = document.createElement("span");
      title.className = "literary-book-title";
      title.textContent = book.title;

      button.title = `${book.title} — ${book.author}`;
      button.setAttribute(
        "aria-label",
        `Open ${book.title} by ${book.author}`
      );

      button.appendChild(title);

      button.addEventListener("click", () => {
        openBook({
          title: book.title,
          author: book.author,
          classification: collection.name
        });
      });

      bookShelf.appendChild(button);
    });
  }

  search.addEventListener("input", renderBooks);

  /* =========================================
     ARCHIVIST'S COMMENTARY
  ========================================= */

  function getCommentary(book) {
    const title = book.title.toLowerCase();

    if (title.includes("hannibal")) {
      return "Hannibal, naturally. Godfather, your literary preferences continue to make an exceptionally convincing case for psychological investigation.";
    }

    if (title.includes("dorian gray")) {
      return "Beauty, vanity, morality, and a carefully maintained public image. How very suspiciously appropriate.";
    }

    if (title.includes("prince")) {
      return "Political strategy and the architecture of power. I should have known you would preserve this particular volume.";
    }

    if (title.includes("sherlock") ||
        book.author.includes("Conan Doyle")) {
      return "Another investigation! Godfather, must every intellectual pursuit involve discovering what someone is concealing?";
    }

    if (title.includes("chess") ||
        title.includes("strateg")) {
      return "Strategy again. I suspect you cannot even choose a breakfast without considering several possible outcomes.";
    }

    if (title.includes("love") ||
        title.includes("seduction")) {
      return "Oh? A book concerning affection? How interesting. The Archivist shall be taking extensive notes.";
    }

    if (title.includes("human") ||
        title.includes("psychology")) {
      return "The human mind continues to fascinate you. I wonder whether you have ever considered allowing one to remain mysterious.";
    }

    if (title.includes("1984") ||
        title.includes("brave new world")) {
      return "A study of society, power, and uncomfortable possibilities. Apparently cheerful reading was never an option.";
    }

    const observations = [
      "A distinguished addition to your collection. I am beginning to suspect your bookshelves require their own academic institution.",
      "Godfather, your literary preferences are becoming increasingly difficult to describe without sounding deeply concerned.",
      "Another volume preserved. The Archivist admires your curiosity, although she questions your definition of leisure.",
      "An interesting selection. I suspect you have several elaborate opinions concerning this particular work.",
      "A book worthy of examination. Naturally, I expect you to provide an unnecessarily detailed philosophical interpretation.",
      "Your commitment to intellectual complexity remains astonishing. Have you considered reading something entirely ridiculous for once?"
    ];

    const index = allBooks.findIndex(item =>
      item.title === book.title &&
      item.author === book.author
    );

    return observations[
      Math.max(index, 0) % observations.length
    ];
  }

  /* =========================================
     OPEN ANTIQUE CATALOGUE CARD
  ========================================= */

  function openBook(book) {
    lastFocusedElement = document.activeElement;

    modalTitle.textContent = book.title;
    modalAuthor.textContent = `By ${book.author}`;
    modalClassification.textContent = book.classification;
    modalCommentary.textContent = getCommentary(book);

    modal.classList.remove("hidden");
    modalClose.focus();
  }

  function closeBook() {
    if (modal.classList.contains("hidden")) return;

    modal.classList.add("hidden");

    if (lastFocusedElement?.isConnected) {
      lastFocusedElement.focus();
    }
  }

  modalClose.addEventListener("click", closeBook);

  modal.addEventListener("click", event => {
    if (event.target === modal) {
      closeBook();
    }
  });

  document.addEventListener("keydown", event => {
    if (
      event.key === "Escape" &&
      !modal.classList.contains("hidden")
    ) {
      closeBook();
    }
  });

  /* =========================================
     RANDOM BOOK GENERATOR
  ========================================= */

  randomBtn.addEventListener("click", () => {
    const index = Math.floor(
      Math.random() * allBooks.length
    );

    openBook(allBooks[index]);
  });

  /* =========================================
     LITERARY DETECTIVE
  ========================================= */

  function shuffle(array) {
    const copy = [...array];

    for (let i = copy.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));

      [copy[i], copy[j]] = [copy[j], copy[i]];
    }

    return copy;
  }

  function startDetective() {
    clearTimeout(detectiveTimer);

    detectiveQuestions = shuffle(allBooks)
      .filter(book => book.author !== "Anonymous")
      .slice(0, 10);

    detectiveIndex = 0;
    detectiveScore = 0;
    detectivePending = false;

    questionPanel.classList.remove("hidden");
    resultPanel.classList.add("hidden");

    showPanel(detectiveScreen);
    renderDetectiveQuestion();
  }

  function renderDetectiveQuestion() {
    detectivePending = false;

    if (detectiveIndex >= detectiveQuestions.length) {
      showDetectiveResults();
      return;
    }

    const book = detectiveQuestions[detectiveIndex];

    questionProgress.textContent =
      `QUESTION ${detectiveIndex + 1} OF ${detectiveQuestions.length}`;

    questionTitle.textContent =
      `Who wrote "${book.title}"?`;

    feedback.textContent = "";
    answerContainer.innerHTML = "";

    const wrongAuthors = shuffle(
      [...new Set(
        allBooks.map(item => item.author)
      )].filter(author => author !== book.author)
    ).slice(0, 2);

    const options = shuffle([
      book.author,
      ...wrongAuthors
    ]);

    options.forEach(author => {
      const button = document.createElement("button");
      button.type = "button";
      button.className = "literary-detective-answer";
      button.textContent = author;

      button.addEventListener("click", () => {
        checkDetectiveAnswer(author, book.author);
      });

      answerContainer.appendChild(button);
    });
  }

  function checkDetectiveAnswer(selected, correct) {
    if (detectivePending) return;

    detectivePending = true;

    answerContainer.querySelectorAll("button")
      .forEach(button => {
        button.disabled = true;
      });

    if (selected === correct) {
      detectiveScore++;

      feedback.textContent =
        "Correct. How irritatingly competent of you, Godfather.";
    } else {
      feedback.textContent =
        `Incorrect. The correct author is ${correct}. ` +
        "This is YOUR collection, darling. How embarrassing.";
    }

    detectiveTimer = setTimeout(() => {
      detectiveIndex++;
      renderDetectiveQuestion();
    }, 1500);
  }

  function showDetectiveResults() {
    questionPanel.classList.add("hidden");
    resultPanel.classList.remove("hidden");

    scoreDisplay.textContent =
      `FINAL SCORE: ${detectiveScore} / ${detectiveQuestions.length}`;

    if (detectiveScore === 10) {
      verdictDisplay.textContent =
        "A flawless performance. The Archivist reluctantly acknowledges your intellectual superiority. Temporarily.";
    } else if (detectiveScore >= 7) {
      verdictDisplay.textContent =
        "A respectable performance. Your literary reputation survives another day.";
    } else if (detectiveScore >= 4) {
      verdictDisplay.textContent =
        "Somewhat concerning. Perhaps you should revisit your own bookshelves.";
    } else {
      verdictDisplay.textContent =
        "Godfather. These are YOUR favourite books. The Archivist is speechless.";
    }
  }

  detectiveBtn.addEventListener("click", startDetective);

  detectiveRestartBtn.addEventListener(
    "click",
    startDetective
  );

  detectiveBackBtn.addEventListener("click", () => {
    clearTimeout(detectiveTimer);
    detectivePending = false;

    renderShelfMenu();
    showPanel(main);
  });

  /* =========================================
     SECRET FIFTY-THIRD VOLUME
  ========================================= */

  secretBtn.addEventListener("click", () => {
    if (visitedShelves.size !== 4) return;

    showPanel(secretScreen);
  });

  secretBackBtn.addEventListener("click", () => {
    renderShelfMenu();
    showPanel(main);
  });

  /* =========================================
     OPEN LIBRARY
  ========================================= */

  openBtn.addEventListener("click", () => {
    visitedShelves = new Set();

    currentShelf = 0;

    clearTimeout(detectiveTimer);
    detectivePending = false;

    closeBook();

    showScreen(screen);
    screen.hidden = false;
    screen.classList.remove("hidden");

    showPanel(entrance);
    startMusic();
  });

  /* =========================================
     ENTER MAIN LIBRARY
  ========================================= */

  beginBtn.addEventListener("click", () => {
    renderShelfMenu();
    showPanel(main);
  });

  /* =========================================
     RETURN FROM BOOKSHELF
  ========================================= */

  shelfBackBtn.addEventListener("click", () => {
    renderShelfMenu();
    showPanel(main);
  });

  /* =========================================
     RETURN TO ARCHIVE
  ========================================= */

  backBtn.addEventListener("click", () => {
    clearTimeout(detectiveTimer);

    detectivePending = false;
    visitedShelves = new Set();
    currentShelf = 0;

    closeBook();
    stopMusic();

    returnToArchive();
  });

  /* =========================================
     END OF LITERARY LIBRARY
  ========================================= */

})();
/* =========================================
   THE GODFATHER SIMULATOR
   COMPLETE INTERACTIVE JAVASCRIPT
========================================= */

(() => {
  "use strict";

  const $ = id => document.getElementById(id);

  const screen = $("godfatherSimulatorScreen");
  const openBtn = $("openGodfatherSimulatorBtn");
  const backBtn = $("simulatorBackBtn");
  const music = $("simulatorMusic");

  if (!screen || !openBtn || !music) {
    console.warn("Godfather Simulator elements are missing.");
    return;
  }

  /* =========================================
     ELEMENTS
  ========================================= */

  const entrance = $("simulatorEntrance");
  const menu = $("simulatorMenu");
  const beginBtn = $("simulatorBeginBtn");
  const gallery = $("simulatorExperimentGallery");
  const progress = $("simulatorProgress");

  const panels = [
    $("simulatorResponsePanel"),
    $("simulatorRestraintPanel"),
    $("simulatorDenialPanel"),
    $("simulatorOverthinkingPanel"),
    $("simulatorReportPanel")
  ];

  const responseBack = $("simulatorResponseBack");
  const situations = $("simulatorSituations");
  const generatedResponse = $("simulatorGeneratedResponse");
  const generateAgain = $("simulatorGenerateAgain");

  const restraintBack = $("simulatorRestraintBack");
  const restraintQuestion = $("simulatorRestraintQuestion");
  const restraintAnswers = $("simulatorRestraintAnswers");
  const restraintFill = $("simulatorRestraintFill");
  const restraintValue = $("simulatorRestraintValue");
  const restraintFeedback = $("simulatorRestraintFeedback");

  const denialBack = $("simulatorDenialBack");
  const denyBtn = $("simulatorDenyBtn");
  const admitBtn = $("simulatorAdmitBtn");
  const denialResult = $("simulatorDenialResult");

  const overthinkingBack = $("simulatorOverthinkingBack");
  const overthinkingQuestion = $("simulatorOverthinkingQuestion");
  const overthinkingAnswers = $("simulatorOverthinkingAnswers");
  const overthinkingFeedback = $("simulatorOverthinkingFeedback");

  const reportBack = $("simulatorReportBack");
  const reportContent = $("simulatorReportContent");
  const printBtn = $("simulatorPrintBtn");
  const restartBtn = $("simulatorRestartBtn");

  /* =========================================
     REGISTER SCREEN AND MUSIC
  ========================================= */

  if (!screens.includes(screen)) {
    screens.push(screen);
  }

  if (!allMusic.includes(music)) {
    allMusic.push(music);
  }

  music.volume = 0.4;
  music.loop = true;

  /* =========================================
     STATE
  ========================================= */

  let completed = new Set();

  let restraintIndex = 0;
  let composure = 100;
  let restraintTimer = null;

  let overthinkingIndex = 0;
  let overthinkingScore = 0;
  let overthinkingTimer = null;

  let denialAttempts = 0;
  let denialResolved = false;

  let selectedSituation = 0;

  /* =========================================
     EXPERIMENT INFORMATION
  ========================================= */

  const experiments = [
    {
      title: "The Response Generator",
      icon: "🧠",
      description:
        "Generate unnecessarily sophisticated responses."
    },
    {
      title: "The Emotional Restraint Meter",
      icon: "🎭",
      description:
        "Determine whether the subject can maintain his composure."
    },
    {
      title: "The Affection Denial Machine",
      icon: "🥀",
      description:
        "Investigate the subject's suspicious emotional evasions."
    },
    {
      title: "The Overthinking Laboratory",
      icon: "♟️",
      description:
        "Examine the subject's inability to answer simple questions."
    },
    {
      title: "The Final Personality Report",
      icon: "📜",
      description:
        "The Archivist's entirely unqualified conclusions."
    }
  ];

  /* =========================================
     NAVIGATION
  ========================================= */

  function showPanel(panel) {
    [entrance, menu, ...panels].forEach(item => {
      item.classList.add("hidden");
    });

    panel.classList.remove("hidden");
    screen.scrollTop = 0;
  }

  function clearTimers() {
    clearTimeout(restraintTimer);
    clearTimeout(overthinkingTimer);

    restraintTimer = null;
    overthinkingTimer = null;
  }

  function resetState() {
    clearTimers();

    completed = new Set();

    restraintIndex = 0;
    composure = 100;

    overthinkingIndex = 0;
    overthinkingScore = 0;

    denialAttempts = 0;
    denialResolved = false;

    selectedSituation = 0;
  }

  function startMusic() {
    stopAllMusic();

    music.currentTime = 0;

    music.play().catch(() => {
      console.info("Simulator music awaits user interaction.");
    });
  }

  function stopMusic() {
    music.pause();
    music.currentTime = 0;
  }

  function completeExperiment(index) {
    completed.add(index);
  }

  function returnToMenu() {
    clearTimers();
    renderMenu();
    showPanel(menu);
  }

  /* =========================================
     RENDER EXPERIMENT MENU
  ========================================= */

  function renderMenu() {
    gallery.innerHTML = "";

    progress.textContent =
      `${completed.size} OF 4 EXPERIMENTS COMPLETED`;

    experiments.forEach((experiment, index) => {
      const isReport = index === 4;
      const unlocked = !isReport || completed.size === 4;

      const button = document.createElement("button");
      button.type = "button";
      button.className = "simulator-experiment-card";
      button.disabled = !unlocked;

      const icon = document.createElement("span");
      icon.className = "simulator-experiment-icon";
      icon.textContent = experiment.icon;

      const title = document.createElement("span");
      title.className = "simulator-experiment-title";
      title.textContent = experiment.title;

      const description = document.createElement("span");
      description.className = "simulator-experiment-description";
      description.textContent = experiment.description;

      const status = document.createElement("span");
      status.className = "simulator-experiment-status";

      status.textContent = isReport
        ? unlocked
          ? "CONFIDENTIAL REPORT UNSEALED"
          : "LOCKED UNTIL FOUR EXPERIMENTS ARE COMPLETED"
        : completed.has(index)
          ? "EXPERIMENT COMPLETED ✓"
          : "BEGIN EXPERIMENT";

      button.append(icon, title, description, status);

      button.addEventListener("click", () => {
        openExperiment(index);
      });

      gallery.appendChild(button);
    });
  }

  function openExperiment(index) {
    clearTimers();

    switch (index) {
      case 0:
        openResponseGenerator();
        break;

      case 1:
        openRestraintMeter();
        break;

      case 2:
        openDenialMachine();
        break;

      case 3:
        openOverthinkingLab();
        break;

      case 4:
        if (completed.size === 4) {
          openReport();
        }
        break;
    }
  }

  /* =========================================
     EXPERIMENT 001
     GODFATHER RESPONSE GENERATOR
  ========================================= */

  const responseSituations = [
    {
      situation: "Someone asks how you're feeling.",
      responses: [
        "My present psychological constitution is not sufficiently stable to warrant a definitive classification.",
        "I find the question philosophically inadequate. What precisely constitutes feeling?",
        "I am experiencing the ordinary complexities of human consciousness. Nothing more need be disclosed."
      ]
    },
    {
      situation: "Enola sends another terrible pickup line.",
      responses: [
        "Your continued assault upon linguistic dignity is becoming an anthropological curiosity.",
        "I refuse to dignify this appalling display of romantic incompetence with a response.",
        "The intellectual quality of your proposition is regrettable. Its persistence, however, is remarkable."
      ]
    },
    {
      situation: "Someone questions your intelligence.",
      responses: [
        "I have neither the inclination nor the obligation to correct every erroneous assessment.",
        "Your conclusion appears to have preceded the acquisition of sufficient evidence.",
        "An interesting hypothesis. Unfortunately, your methodology is deeply flawed."
      ]
    },
    {
      situation: "Enola accuses you of being affectionate.",
      responses: [
        "Your interpretation of my behaviour demonstrates a fascinating commitment to confirmation bias.",
        "I categorically reject these allegations on epistemological grounds.",
        "Affection is a complex psychological phenomenon. Your evidence remains insufficient."
      ]
    },
    {
      situation: "Someone asks what you want for dinner.",
      responses: [
        "The selection of sustenance requires consideration of nutritional efficiency, personal preference, and available resources.",
        "Before answering, we must establish whether desire is genuinely autonomous.",
        "I shall require approximately forty minutes to evaluate the available alternatives."
      ]
    }
  ];

  function openResponseGenerator() {
    situations.innerHTML = "";

    generatedResponse.classList.add("hidden");
    generateAgain.classList.add("hidden");

    responseSituations.forEach((item, index) => {
      const button = document.createElement("button");

      button.type = "button";
      button.className = "simulator-option";
      button.textContent = item.situation;

      button.addEventListener("click", () => {
        selectedSituation = index;
        generateResponse();
      });

      situations.appendChild(button);
    });

    showPanel(panels[0]);
  }

  function generateResponse() {
    const situation = responseSituations[selectedSituation];

    const index = Math.floor(
      Math.random() * situation.responses.length
    );

    generatedResponse.textContent =
      `"${situation.responses[index]}"`;

    generatedResponse.classList.remove("hidden");
    generateAgain.classList.remove("hidden");

    completeExperiment(0);
  }

  generateAgain.addEventListener("click", generateResponse);

  responseBack.addEventListener("click", returnToMenu);

  /* =========================================
     EXPERIMENT 002
     EMOTIONAL RESTRAINT METER
  ========================================= */

  const restraintQuestions = [
    {
      question:
        "Enola calls you Adrikins in front of your imaginary council. What do you do?",
      answers: [
        {
          text: "Maintain absolute composure.",
          loss: 10
        },
        {
          text: "Demand that she stop immediately.",
          loss: 20
        },
        {
          text: "Secretly find it amusing.",
          loss: 30
        }
      ]
    },
    {
      question:
        "Enola presents photographic evidence of your softer side.",
      answers: [
        {
          text: "Dispute the authenticity of the evidence.",
          loss: 15
        },
        {
          text: "Declare the investigation illegitimate.",
          loss: 20
        },
        {
          text: "Admit the photographs are rather endearing.",
          loss: 30
        }
      ]
    },
    {
      question:
        "Someone compliments your mysterious personality.",
      answers: [
        {
          text: "Accept the compliment with dignity.",
          loss: 10
        },
        {
          text: "Deliver a philosophical explanation.",
          loss: 20
        },
        {
          text: "Become suspicious of their intentions.",
          loss: 25
        }
      ]
    },
    {
      question:
        "Enola sends a particularly ridiculous love confession.",
      answers: [
        {
          text: "Respond with intellectual criticism.",
          loss: 15
        },
        {
          text: "Pretend not to be entertained.",
          loss: 25
        },
        {
          text: "Laugh despite yourself.",
          loss: 35
        }
      ]
    },
    {
      question:
        "Final examination: Enola calls you adorable.",
      answers: [
        {
          text: "Object immediately.",
          loss: 20
        },
        {
          text: "Demand supporting evidence.",
          loss: 25
        },
        {
          text: "Accept your fate.",
          loss: 40
        }
      ]
    }
  ];

  function updateRestraintMeter() {
    restraintFill.style.width = `${composure}%`;
    restraintValue.textContent = `${composure}%`;
  }

  function openRestraintMeter() {
    restraintIndex = 0;
    composure = 100;

    restraintFeedback.textContent = "";

    updateRestraintMeter();
    showPanel(panels[1]);
    renderRestraintQuestion();
  }

  function renderRestraintQuestion() {
    if (restraintIndex >= restraintQuestions.length) {
      finishRestraintMeter();
      return;
    }

    const question = restraintQuestions[restraintIndex];

    restraintQuestion.textContent =
      `QUESTION ${restraintIndex + 1} OF 5: ${question.question}`;

    restraintAnswers.innerHTML = "";
    restraintFeedback.textContent = "";

    question.answers.forEach(answer => {
      const button = document.createElement("button");

      button.type = "button";
      button.className = "simulator-option";
      button.textContent = answer.text;

      button.addEventListener("click", () => {
        restraintAnswers.querySelectorAll("button")
          .forEach(item => item.disabled = true);

        composure = Math.max(
          0,
          composure - answer.loss
        );

        updateRestraintMeter();

        restraintFeedback.textContent =
          composure === 0
            ? "CRITICAL FAILURE. THE SUBJECT'S COMPOSURE HAS COLLAPSED."
            : "The Archivist has detected a measurable disturbance.";

        restraintIndex++;

        restraintTimer = setTimeout(() => {
          renderRestraintQuestion();
        }, 1100);
      });

      restraintAnswers.appendChild(button);
    });
  }

  function finishRestraintMeter() {
    restraintQuestion.textContent =
      "EMOTIONAL RESTRAINT EXAMINATION COMPLETE";

    restraintAnswers.innerHTML = "";

    restraintFeedback.textContent =
      composure > 50
        ? "The subject has maintained a suspicious degree of composure."
        : composure > 0
          ? "The subject's carefully cultivated dignity has suffered considerable damage."
          : "TOTAL COMPOSURE FAILURE. ENOLA IS DELIGHTED.";

    completeExperiment(1);

    const button = document.createElement("button");
    button.type = "button";
    button.className = "simulator-option";
    button.textContent = "RETURN TO EXPERIMENTS";

    button.addEventListener("click", returnToMenu);

    restraintAnswers.appendChild(button);
  }

  restraintBack.addEventListener("click", returnToMenu);

  /* =========================================
     EXPERIMENT 003
     AFFECTION DENIAL MACHINE
  ========================================= */

  function openDenialMachine() {
    denialAttempts = 0;
    denialResolved = false;

    denialResult.textContent = "";
    denialResult.classList.add("hidden");

    denyBtn.disabled = false;
    admitBtn.disabled = false;

    showPanel(panels[2]);
  }

  denyBtn.addEventListener("click", () => {
    if (denialResolved) return;

    denialAttempts++;

    const responses = [
      "DENIAL DETECTED. THE MACHINE REMAINS UNCONVINCED.",
      "SECOND DENIAL RECORDED. SUSPICION INCREASING.",
      "THIRD DENIAL DETECTED. EMOTIONAL EVASION CONFIRMED."
    ];

    denialResult.textContent =
      responses[Math.min(denialAttempts - 1, 2)];

    denialResult.classList.remove("hidden");

    if (denialAttempts >= 3) {
      denialResolved = true;

      denialResult.textContent +=
        "\n\nFINAL VERDICT: AFFECTION CONFIRMED. " +
        "THE ARCHIVIST REFUSES FURTHER APPEALS.";

      denialResult.style.whiteSpace = "pre-line";

      denyBtn.disabled = true;
      admitBtn.disabled = true;

      completeExperiment(2);
    }
  });

  admitBtn.addEventListener("click", () => {
    if (denialResolved) return;

    denialResolved = true;

    denialResult.textContent =
      "DECLARATION RECORDED.\n\n" +
      "THE ARCHIVIST IS EXTREMELY PLEASED.\n\n" +
      "AFFECTION CONFIRMED.";

    denialResult.style.whiteSpace = "pre-line";
    denialResult.classList.remove("hidden");

    denyBtn.disabled = true;
    admitBtn.disabled = true;

    completeExperiment(2);
  });

  denialBack.addEventListener("click", returnToMenu);

  /* =========================================
     EXPERIMENT 004
     INTELLECTUAL OVERTHINKING LABORATORY
  ========================================= */

  const overthinkingQuestions = [
    {
      question:
        "Someone asks whether you would like tea or coffee.",
      answers: [
        {
          text: "Tea, please.",
          points: 0
        },
        {
          text: "That depends upon the circumstances.",
          points: 10
        },
        {
          text: "We must first interrogate the philosophical foundations of preference.",
          points: 20
        }
      ]
    },
    {
      question:
        "Enola asks whether you missed her.",
      answers: [
        {
          text: "Yes.",
          points: 0
        },
        {
          text: "Define missing someone.",
          points: 10
        },
        {
          text: "Absence is a complex temporal and psychological phenomenon.",
          points: 20
        }
      ]
    },
    {
      question:
        "Someone asks you to choose a movie.",
      answers: [
        {
          text: "Choose something entertaining.",
          points: 0
        },
        {
          text: "Examine the available genres.",
          points: 10
        },
        {
          text: "Construct a comparative analytical framework for cinematic excellence.",
          points: 20
        }
      ]
    },
    {
      question:
        "You receive a simple compliment.",
      answers: [
        {
          text: "Thank you.",
          points: 0
        },
        {
          text: "Question the sincerity of the speaker.",
          points: 10
        },
        {
          text: "Investigate the psychological motivations underlying the compliment.",
          points: 20
        }
      ]
    },
    {
      question:
        "Enola asks whether you like her.",
      answers: [
        {
          text: "Yes, obviously.",
          points: 0
        },
        {
          text: "That depends upon your definition of liking.",
          points: 10
        },
        {
          text: "The epistemological complexities of interpersonal attachment prohibit a simple answer.",
          points: 20
        }
      ]
    }
  ];

  function openOverthinkingLab() {
    overthinkingIndex = 0;
    overthinkingScore = 0;

    showPanel(panels[3]);
    renderOverthinkingQuestion();
  }

  function renderOverthinkingQuestion() {
    if (overthinkingIndex >= overthinkingQuestions.length) {
      finishOverthinking();
      return;
    }

    const question = overthinkingQuestions[overthinkingIndex];

    overthinkingQuestion.textContent =
      `QUESTION ${overthinkingIndex + 1} OF 5: ${question.question}`;

    overthinkingAnswers.innerHTML = "";
    overthinkingFeedback.textContent = "";

    question.answers.forEach(answer => {
      const button = document.createElement("button");

      button.type = "button";
      button.className = "simulator-option";
      button.textContent = answer.text;

      button.addEventListener("click", () => {
        overthinkingAnswers.querySelectorAll("button")
          .forEach(item => item.disabled = true);

        overthinkingScore += answer.points;

        overthinkingFeedback.textContent =
          answer.points === 20
            ? "MAXIMUM INTELLECTUAL THEATRICS DETECTED."
            : answer.points === 10
              ? "MODERATE OVERTHINKING RECORDED."
              : "A NORMAL ANSWER? HOW UNCHARACTERISTIC.";

        overthinkingIndex++;

        overthinkingTimer = setTimeout(() => {
          renderOverthinkingQuestion();
        }, 1100);
      });

      overthinkingAnswers.appendChild(button);
    });
  }

  function finishOverthinking() {
    overthinkingQuestion.textContent =
      "OVERTHINKING EXAMINATION COMPLETE";

    overthinkingAnswers.innerHTML = "";

    overthinkingFeedback.textContent =
      `FINAL OVERTHINKING LEVEL: ${overthinkingScore}%`;

    completeExperiment(3);

    const button = document.createElement("button");
    button.type = "button";
    button.className = "simulator-option";
    button.textContent = "RETURN TO EXPERIMENTS";

    button.addEventListener("click", returnToMenu);

    overthinkingAnswers.appendChild(button);
  }

  overthinkingBack.addEventListener("click", returnToMenu);

  /* =========================================
     EXPERIMENT 005
     FINAL PERSONALITY REPORT
  ========================================= */

  function addReportLine(label, value) {
    const paragraph = document.createElement("p");

    const strong = document.createElement("strong");
    strong.textContent = `${label}: `;

    paragraph.appendChild(strong);
    paragraph.appendChild(document.createTextNode(value));

    reportContent.appendChild(paragraph);
  }

  function openReport() {
    if (completed.size !== 4) return;

    reportContent.innerHTML = "";

    const heading = document.createElement("h3");
    heading.textContent = "CONFIDENTIAL SUBJECT ASSESSMENT";

    reportContent.appendChild(heading);

    addReportLine("SUBJECT", "GODFATHER");
    addReportLine("INVESTIGATOR", "ENOLA");
    addReportLine("CLASSIFICATION", "EXCEPTIONALLY PECULIAR");
    addReportLine("INTELLECTUAL THEATRICS", "EXTREME");

    addReportLine(
      "EMOTIONAL COMPOSURE",
      `${composure}% REMAINING`
    );

    addReportLine(
      "OVERTHINKING LEVEL",
      `${overthinkingScore}%`
    );

    addReportLine(
      "AFFECTION DENIAL",
      denialAttempts >= 3
        ? "THREE FAILED DENIALS RECORDED"
        : "SUSPICIOUSLY COOPERATIVE"
    );

    addReportLine(
      "TOLERANCE FOR ENOLA",
      "SUSPICIOUSLY HIGH"
    );

    addReportLine(
      "FINAL DIAGNOSIS",
      "TERMINALLY GODFATHER"
    );

    const conclusion = document.createElement("p");

    conclusion.textContent =
      "Following extensive experimentation, " +
      "the Archivist has concluded that the subject " +
      "is intellectually formidable, emotionally evasive, " +
      "unnecessarily dramatic, and remarkably tolerant " +
      "of Enola's continued investigations.";

    reportContent.appendChild(conclusion);

    const stamp = document.createElement("div");
    stamp.className = "simulator-report-stamp";
    stamp.textContent = "OFFICIALLY UNQUALIFIED";

    reportContent.appendChild(stamp);

    showPanel(panels[4]);
  }

  reportBack.addEventListener("click", returnToMenu);

  /* =========================================
     PRINT REPORT
  ========================================= */

  printBtn.addEventListener("click", () => {
    window.print();
  });

  /* =========================================
     RESTART ALL EXPERIMENTS
  ========================================= */

  restartBtn.addEventListener("click", () => {
    resetState();
    renderMenu();
    showPanel(menu);
  });

  /* =========================================
     OPEN SIMULATOR
  ========================================= */

  openBtn.addEventListener("click", () => {
    resetState();

    stopAllMusic();

    showScreen(screen);

    screen.hidden = false;
    screen.classList.remove("hidden");

    showPanel(entrance);
    startMusic();
  });

  beginBtn.addEventListener("click", () => {
    renderMenu();
    showPanel(menu);
  });

  /* =========================================
     RETURN TO ARCHIVE
  ========================================= */

  backBtn.addEventListener("click", () => {
    clearTimers();
    stopMusic();
    resetState();

    returnToArchive();
  });

  /* =========================================
     END OF GODFATHER SIMULATOR
  ========================================= */

})();
/* =========================================
   OPEN WHEN LETTERS
   COMPLETE INTERACTIVE JAVASCRIPT
========================================= */

(() => {
  "use strict";

  const $ = id => document.getElementById(id);

  const screen = $("openWhenScreen");
  const openBtn = $("openWhenBtn");
  const backBtn = $("openWhenBackBtn");
  const music = $("openWhenMusic");

  if (!screen || !openBtn || !music) {
    console.warn("Open When elements are missing.");
    return;
  }

  const entrance = $("openWhenEntrance");
  const collection = $("openWhenCollection");
  const letterPanel = $("openWhenLetter");
  const finale = $("openWhenFinale");

  const beginBtn = $("openWhenBeginBtn");
  const gallery = $("openWhenEnvelopeGallery");
  const progress = $("openWhenProgress");
  const randomBtn = $("openWhenRandomBtn");

  const letterNumber = $("openWhenLetterNumber");
  const letterTitle = $("openWhenLetterTitle");
  const letterContent = $("openWhenLetterContent");
  const finalContent = $("openWhenFinalContent");

  const returnBtn = $("openWhenReturnBtn");
  const resealBtn = $("openWhenResealBtn");
  const finalBackBtn = $("openWhenFinalBackBtn");

  /* REGISTER SCREEN AND MUSIC */

  if (!screens.includes(screen)) {
    screens.push(screen);
  }

  if (!allMusic.includes(music)) {
    allMusic.push(music);
  }

  music.volume = 0.4;
  music.loop = true;

  /* =========================================
     EDIT YOUR TEN LETTERS HERE
     Replace the paragraphs with your own words.
  ========================================= */

  const letters = [
    {
      title: "Open When You're Sad",
      paragraphs: [
        "Godfather,",
        "If you're reading this, perhaps today has been difficult, but you'd never admit it because I dont think you even believe in being sad.",
        "But if you are actually ready to admit you're sad, just remember 'I'm a call or text away!.",
        "But first you'll have to tell me who made you sad in the first place so i could possibly find them and sell their info the dark web, no joke inteneded",
         "I know I can't magically fix everything, but I hope this silly little letter makes you smile, even if it's just a tiny bit!!!",
      "And if you need to cry, CRYYYY!!! If you need to rest, RESTTT!!! If you need to complain about absolutely everything, I'M LISTENINGGG!!!",
      "Just don't be too hard on yourself,",
        "With affection, Enola."
      ]
    },
    {
      title: "Open When You Can't Sleep",
      paragraphs: [
        "Godfather,",
        "If the night feels unusually long, you can always text (or call)cus I'm always a text or call away!.",
        "You can always come to me when you're having ypur little nightmares and I will be there to save the day!.",
        "or if it's just something bothering you, you could always just talk about it with me, I'm great at keeping secrets",
  "I know it's not always easy to stop thinking about things, but you deserve a little peace too!!",
  "I wish I could be there to keep you company until you fall asleep!.",
  "We could talk about absolutely nothing, or I could just sit quietly with you!!",
  "But for now, I hope this letter keeps you a little company.",
  "Please get some rest.",
  "You don't have to do anything else tonight!.",
  "I'm proud of you for making it through another day, even if it wasn't the best one!!",
  "Sleep well, Godfather!!",
  "I hope tomorrow is gentle with you.",
  "Lots of love, Your kitty, Enola!! ",
  "Sleep well, Enola."
      ]
    },
    {
      title: "Open When You Feel Lonely",
      paragraphs: [
        "Godfather,",
        "You could never be too lonely, because I'm always here to save the day!.",
        "send a message and I'll reply in seconds!.",
        "Even when you're quiet!!! Even when you're tired!!! Even when you have absolutely nothing to say!!!",
      "I still appreciate you!!!, but dont get the wrong idea!( ,,⩌'︿'⩌ꐦ,,)",
      "And if you ever feel like nobody notices the little things about you, WELL I DOOO!!!",
      "I notice more than you probably think!!!",
      "So please don't convince yourself that you're unimportant!!!",
      "BECAUSE YOU ARE NOTTT!",
      "And if you want some company, come bother me!!!",
      "I WILL GLADLY BE ANNOYING!",
        "With affection, Enola."
      ]
    },
    {
      title: "Open When You Miss Me",
      paragraphs: [
        "Godfather,",
        "If you happen to miss your favourite little nuisance, I suppose I should be flattered.",
        "Consider this a reminder that our ridiculous conversations are among my favourite things.",
        "If you're reading this because you miss me, then I hope you know I'm probably somewhere doing something ridiculous!",
      "Maybe talking too much!",
      "Maybe laughing at something that isn't even funny",
      "Maybe getting distracted when I'm supposed to be doing something important",
      "YOU KNOW HOW I AM! ",
      "I wish I could magically appear beside you just to annoy you for five minutes!",
      "And then probably stay for another hour because I forgot I was supposed to leave!",
      "But until we talk again, you have this little letter!",
      "Think of it as a tiny piece of me that you can keep!",
        "Your favourite kitty, Enola."
      ]
    },
    {
      title: "Open When You're Overthinking",
      paragraphs: [
        "My Dear Intellectual Menace,",
        "Not every question requires an elaborate philosophical investigation.",
        "Sometimes it's enough to pause, breathe, and allow yourself not to know everything.",
         "You're allowed to take a break from your own thoughts.",
      "And please don't assume the worst just because you don't know what's going to happen, I'm the only one allowed to that",
        "With affection and mild concern, Enola."
      ]
    },
    {
      title: "Open When You're Exhausted",
      paragraphs: [
        "Godfather,",
        "You are allowed to rest without earning it first.",
        "The world will continue turning if you take a little time for yourself.",
         "You don't have to finish every single thing before you deserve a break!!!",
      "You've been trying, and that matters!",
      "Even if today wasn't very productive",
      "Even if you didn't finish everything",
      "Even if all you managed to do was get through the day!",
      "THAT STILL COUNTS!",
      "Drink some waterrrr",
      "Get comfortable",
      "And stop treating yourself like some machine that never gets tired!!!",
        "Rest well, Enola."
      ]
    },
    {
      title: "Open When You Need Reassurance",
      paragraphs: [
        "Godfather,",
        "You don't need to be extraordinary every moment to deserve appreciation.",
        "You matter even on the days when you feel uncertain of yourself.",
          "And before you start thinking about everything you still have to do, rest for a little while.",
      "You don't have to finish everything in one day.",
      "I know you probably have responsibilities and things you want to get done, but you're allowed to be tired too.",
      "Even if you didn't accomplish everything you wanted today, that doesn't mean you wasted the day.",
      "Sometimes getting through it is enough.",
      "And don't feel guilty about taking a break.",
      "You deserve to rest without having to justify it.",
      "I hope you feel better after getting some proper sleep.",
        "With affection, Enola."
      ]
    },
    {
      title: "Open When You're Angry",
      paragraphs: [
        "Godfather,",
        "Whatever has upset you, I hope you give yourself a moment before deciding what to do next.",
        "orrrr you could just tell me who caused it so I could find them too and possibly mail their kidney to you!",
        "And if you need to complain about what happened, I'm willing to listen.",
      "You don't have to keep everything to yourself.",
        "With care, Enola."
      ]
    },
    {
      title: "Open When Something Wonderful Happens",
      paragraphs: [
        "GODFATHER!",
        "Something wonderful happened, didn't it?",
        "I hope you're allowing yourself to enjoy it properly!, you could even tell me about it!",
           "I don't know what it is yet, but I hope you're really enjoying this moment!.",
        "With excitement, Enola."
      ]
    },
    {
      title: "Open When You Forget How Much You Matter",
      paragraphs: [
        "Godfather,",
        "You are more than your accomplishments, your intelligence, or the expectations you place upon yourself.",
        "I know it's easy to feel like you aren't doing enough sometimes.",
      "Or to wonder whether you actually make a difference to anyone.",
      "But you do!.",
      "Just remember that someone actually took time to build this if you think you dont matter!",
        "With affection, Enola."
      ]
    }
  ];

  /* =========================================
     SECRET ELEVENTH LETTER
     EDIT THIS TOO
  ========================================= */

  const finalLetter = [
    "Godfather,",
    "If you've opened all ten letters, then I hope at least one of them found you at the moment you needed it.",
    "I cannot promise to have the perfect words for every situation, even though i can sometimes be terrible to find the right words and sometimes have to scroll through my dictionary to find the right words with you, then i end up sounding ai,heh.",
    "But I hope these letters remind you that someone cared enough to make a whole website for you.",
  "So you've actually read all ten letters?",
  "I wasn't expecting you to get through all of them so quickly",
  "I hope you liked them, though.",
  "I know some of them might have been a little silly, but I really wanted to make something you could come back to whenever you needed it.",
  "I know I can't always be around, and I definitely won't always know the perfect thing to say.",
  "But I hope these letters remind you that you're someone I care about.",
  "I wanted you to have something that could make you smile on a bad day, or just keep you company for a little while.",
  "And I hope at least one of them managed to do that.",
  "I enjoy our conversations, even the completely ridiculous ones!.",
  "And I'm glad we've gotten to know each other.",
  "And when the difficult ones come around, please remember to be kind to yourself.",
  "You don't have to handle everything perfectly.",
  "And you don't have to pretend you're okay all the time.",
  "Anyway, I'm going to stop before this turns into an entire speech",
  "Take care of yourself",
  "Lots of love,",
  "Enola ",
  "With affection, your favourite kitty, Enola. "
];

  /* =========================================
     STATE
  ========================================= */

  let openedLetters = new Set();
  let openingTimer = null;

  /* =========================================
     PANEL NAVIGATION
  ========================================= */

  function showPanel(panel) {
    [entrance, collection, letterPanel, finale]
      .forEach(item => item.classList.add("hidden"));

    panel.classList.remove("hidden");
    screen.scrollTop = 0;
  }

  /* =========================================
     MUSIC
  ========================================= */

  function startMusic() {
    stopAllMusic();

    music.currentTime = 0;

    music.play().catch(() => {
      console.info("Open When music awaits interaction.");
    });
  }

  function stopMusic() {
    music.pause();
    music.currentTime = 0;
  }

  /* =========================================
     LETTER CONTENT
  ========================================= */

  function fillLetter(container, paragraphs) {
    container.innerHTML = "";

    paragraphs.forEach((text, index) => {
      const paragraph = document.createElement("p");
      paragraph.textContent = text;

      if (index === paragraphs.length - 1) {
        paragraph.classList.add("signature");
      }

      container.appendChild(paragraph);
    });
  }

  /* =========================================
     ENVELOPES
  ========================================= */

  function renderEnvelopes() {
    gallery.innerHTML = "";

    progress.textContent =
      `${openedLetters.size} OF 10 LETTERS OPENED`;

    letters.forEach((letter, index) => {
      const button = document.createElement("button");
      button.type = "button";
      button.className = "openwhen-envelope";

      if (openedLetters.has(index)) {
        button.classList.add("opened");
      }

      const seal = document.createElement("div");
      seal.className = "openwhen-wax-seal";
      seal.textContent = "✦";

      const title = document.createElement("span");
      title.className = "openwhen-envelope-title";
      title.textContent = letter.title;

      const status = document.createElement("span");
      status.className = "openwhen-envelope-status";
      status.textContent = openedLetters.has(index)
        ? "PREVIOUSLY OPENED"
        : "BREAK THE SEAL";

      button.append(seal, title, status);

      button.addEventListener("click", () => {
        openLetter(index, button);
      });

      gallery.appendChild(button);
    });

    /* SECRET ELEVENTH ENVELOPE */

    const unlocked = openedLetters.size === letters.length;

    const finalButton = document.createElement("button");
    finalButton.type = "button";
    finalButton.className = "openwhen-envelope";
    finalButton.disabled = !unlocked;

    const seal = document.createElement("div");
    seal.className = "openwhen-wax-seal";
    seal.textContent = "🗝️";

    const title = document.createElement("span");
    title.className = "openwhen-envelope-title";
    title.textContent = "Open When You've Read Them All";

    const status = document.createElement("span");
    status.className = "openwhen-envelope-status";
    status.textContent = unlocked
      ? "THE FINAL SEAL IS READY"
      : "LOCKED UNTIL TEN LETTERS ARE OPENED";

    finalButton.append(seal, title, status);

    finalButton.addEventListener("click", () => {
      if (!unlocked) return;

      fillLetter(finalContent, finalLetter);
      showPanel(finale);
    });

    gallery.appendChild(finalButton);
  }

  /* =========================================
     OPEN LETTER
  ========================================= */

  function openLetter(index, button) {
    clearTimeout(openingTimer);

    openedLetters.add(index);

    button.classList.add("breaking");

    openingTimer = setTimeout(() => {
      const letter = letters[index];

      letterNumber.textContent =
        `PRIVATE LETTER ${String(index + 1).padStart(2, "0")}`;

      letterTitle.textContent = letter.title;

      fillLetter(letterContent, letter.paragraphs);

      showPanel(letterPanel);
    }, 600);
  }

  /* =========================================
     RANDOM LETTER
  ========================================= */

  randomBtn.addEventListener("click", () => {
    const index = Math.floor(
      Math.random() * letters.length
    );

    const button = gallery.children[index];

    openLetter(index, button);
  });

  /* =========================================
     RETURN TO LETTERS
  ========================================= */

  function returnToLetters() {
    clearTimeout(openingTimer);
    renderEnvelopes();
    showPanel(collection);
  }

  returnBtn.addEventListener("click", returnToLetters);
  resealBtn.addEventListener("click", returnToLetters);
  finalBackBtn.addEventListener("click", returnToLetters);

  /* =========================================
     OPEN ROOM
  ========================================= */

  openBtn.addEventListener("click", () => {
    clearTimeout(openingTimer);

    openedLetters = new Set();

    showScreen(screen);
    screen.hidden = false;
    screen.classList.remove("hidden");

    showPanel(entrance);
    startMusic();
  });

  beginBtn.addEventListener("click", () => {
    renderEnvelopes();
    showPanel(collection);
  });

  /* =========================================
     RETURN TO ARCHIVE
  ========================================= */

  backBtn.addEventListener("click", () => {
    clearTimeout(openingTimer);

    openedLetters = new Set();

    stopMusic();
    returnToArchive();
  });

})();
/* =========================================
   HANNIBAL SCRAPBOOK
========================================= */

(() => {
    "use strict";

    const $ = id => document.getElementById(id);

    const screen = $("hannibalScrapbookScreen");
    const openBtn = $("hannibalScrapbookBtn");
    const backBtn = $("hannibalScrapbookBack");

    const gallery = $("hannibalGallery");
    const shuffleBtn = $("hannibalShuffleBtn");
    const musicBtn = $("hannibalMusicBtn");
    const music = $("hannibalScrapbookMusic");

    const lightbox = $("hannibalLightbox");
    const lightboxImage = $("hannibalLightboxImage");
    const lightboxCaption = $("hannibalLightboxCaption");
    const closeLightboxBtn = $("hannibalCloseLightbox");
    const prevBtn = $("hannibalPrevImage");
    const nextBtn = $("hannibalNextImage");

    if (!screen || !openBtn || !gallery || !music) {
        console.warn("Hannibal Scrapbook elements missing.");
        return;
    }

    /* REGISTER SCREEN AND MUSIC */

    if (typeof screens !== "undefined" && !screens.includes(screen)) {
        screens.push(screen);
    }

    if (typeof allMusic !== "undefined" && !allMusic.includes(music)) {
        allMusic.push(music);
    }

    music.volume = 0.4;
    music.loop = true;

    /* IMAGE LIST */

    const hannibalImages = Array.from(
        { length: 36 },
        (_, index) => {
            const number = index + 1;

            const isJpg =
                number === 7 || number >= 19;

            return {
                number,
                src: `hannibal/h${number}.${isJpg ? "jpg" : "gif"}`
            };
        }
    );

    let currentImages = [...hannibalImages];
    let currentIndex = 0;
    let musicEnabled = true;
    let previousFocus = null;

    /* GALLERY */

    function renderGallery() {
        gallery.innerHTML = "";

        currentImages.forEach((image, index) => {
            const card = document.createElement("button");
            card.type = "button";
            card.className = "hannibal-gallery-card";

            const img = document.createElement("img");
            img.src = image.src;
            img.alt = `Hannibal scrapbook exhibit ${image.number}`;
            img.loading = "lazy";

            const caption = document.createElement("span");
            caption.className = "hannibal-gallery-caption";
            caption.textContent =
                `EXHIBIT ${String(image.number).padStart(2, "0")}`;

            card.append(img, caption);

            card.addEventListener("click", () => {
                openLightbox(index);
            });

            gallery.appendChild(card);
        });
    }

    /* IMAGE VIEWER */

    function updateLightbox() {
        const image = currentImages[currentIndex];

        lightboxImage.src = image.src;
        lightboxImage.alt =
            `Hannibal scrapbook exhibit ${image.number}`;

        lightboxCaption.textContent =
            `EXHIBIT ${String(image.number).padStart(2, "0")}`;
    }

    function openLightbox(index) {
        previousFocus = document.activeElement;
        currentIndex = index;
        updateLightbox();
        lightbox.classList.remove("hidden");
        closeLightboxBtn.focus();
    }

    function closeLightbox() {
        lightbox.classList.add("hidden");
        if (previousFocus && previousFocus.isConnected) {
            previousFocus.focus();
        }
    }

    function changeImage(direction) {
        currentIndex =
            (currentIndex + direction + currentImages.length)
            % currentImages.length;

        updateLightbox();
    }

    closeLightboxBtn.addEventListener("click", closeLightbox);

    prevBtn.addEventListener("click", () => changeImage(-1));
    nextBtn.addEventListener("click", () => changeImage(1));

    lightbox.addEventListener("click", event => {
        if (event.target === lightbox) closeLightbox();
    });

    document.addEventListener("keydown", event => {
        if (lightbox.classList.contains("hidden")) return;

        if (event.key === "Escape") closeLightbox();
        if (event.key === "ArrowLeft") changeImage(-1);
        if (event.key === "ArrowRight") changeImage(1);

        if (event.key === "Tab") {
            const controls = [
                closeLightboxBtn,
                prevBtn,
                nextBtn
            ];

            const index = controls.indexOf(document.activeElement);

            if (event.shiftKey && index <= 0) {
                event.preventDefault();
                controls[controls.length - 1].focus();
            } else if (!event.shiftKey && index === controls.length - 1) {
                event.preventDefault();
                controls[0].focus();
            }
        }
    });

    /* SHUFFLE */

    shuffleBtn.addEventListener("click", () => {
        for (let i = currentImages.length - 1; i > 0; i--) {
            const j = Math.floor(Math.random() * (i + 1));

            [currentImages[i], currentImages[j]] =
                [currentImages[j], currentImages[i]];
        }

        renderGallery();
    });

    /* MUSIC */

    function updateMusicButton() {
        musicBtn.textContent = musicEnabled
            ? "♫ Pause Music"
            : "♫ Play Music";

        musicBtn.setAttribute(
            "aria-pressed",
            String(musicEnabled)
        );
    }

    function startMusic() {
        if (typeof stopAllMusic === "function") {
            stopAllMusic();
        }

        music.currentTime = 0;

        if (musicEnabled) {
            music.play().catch(() => {
                console.info("Music playback awaits interaction.");
            });
        }
    }

    function stopMusic() {
        music.pause();
        music.currentTime = 0;
    }

    musicBtn.addEventListener("click", () => {
        musicEnabled = !musicEnabled;
        updateMusicButton();

        if (musicEnabled) {
            if (typeof stopAllMusic === "function") {
                stopAllMusic();
            }
            music.play().catch(() => {});
        } else {
            music.pause();
        }
    });

    /* OPEN SCRAPBOOK */

    openBtn.addEventListener("click", () => {
        if (typeof showScreen === "function") {
            showScreen(screen);
        } else {
            document.querySelectorAll("section")
                .forEach(section => section.classList.add("hidden"));
        }

        screen.classList.remove("hidden");
        screen.hidden = false;

        currentImages = [...hannibalImages];
        renderGallery();

        musicEnabled = true;
        updateMusicButton();
        startMusic();

        screen.scrollTop = 0;
    });

    /* RETURN TO ARCHIVE */

    backBtn.addEventListener("click", () => {
        closeLightbox();
        stopMusic();

        if (typeof returnToArchive === "function") {
            returnToArchive();
        } else {
            screen.classList.add("hidden");
        }
    });

    /* INITIALIZE */

    renderGallery();
    updateMusicButton();

})();
/* =========================================
   THE INTERROGATION ROOM
   COMPLETE JAVASCRIPT
========================================= */

(() => {
    "use strict";

    const $ = id => document.getElementById(id);

    /* =====================================
       ELEMENTS
    ===================================== */

    const screen = $("interrogationRoomScreen");
    const openBtn = $("interrogationRoomBtn");
    const backBtn = $("interrogationBackBtn");

    const entrance = $("interrogationEntrance");
    const questionPanel = $("interrogationQuestions");
    const reviewPanel = $("interrogationReview");
    const verdictPanel = $("interrogationVerdict");

    const beginBtn = $("interrogationBeginBtn");

    const progress = $("interrogationProgress");
    const progressFill = $("interrogationProgressFill");

    const questionNumber = $("interrogationQuestionNumber");
    const questionText = $("interrogationQuestionText");
    const answerBox = $("interrogationAnswer");

    const previousBtn = $("interrogationPreviousBtn");
    const nextBtn = $("interrogationNextBtn");

    const reviewList = $("interrogationReviewList");
    const editBtn = $("interrogationEditBtn");
    const submitBtn = $("interrogationSubmitBtn");

    const downloadBtn = $("interrogationDownloadBtn");
    const restartBtn = $("interrogationRestartBtn");

    const music = $("interrogationMusic");
    const homepageMusic = $("entranceMusic");

    const requiredElements = [
        screen, openBtn, backBtn,
        entrance, questionPanel, reviewPanel, verdictPanel,
        beginBtn, progress, progressFill,
        questionNumber, questionText, answerBox,
        previousBtn, nextBtn, reviewList,
        editBtn, submitBtn, downloadBtn, restartBtn,
        music
    ];

    if (requiredElements.some(element => !element)) {
        console.warn(
            "Interrogation Room: Some HTML elements are missing."
        );
        return;
    }

    /* =====================================
       REUSE HOMEPAGE MUSIC
    ===================================== */

    if (homepageMusic) {
        const homepageSource =
            homepageMusic.currentSrc ||
            homepageMusic.querySelector("source")?.src ||
            homepageMusic.src;

        if (homepageSource) {
            music.src = homepageSource;
        }
    } else {
        console.warn(
            "Homepage music element 'entranceMusic' was not found."
        );
    }

    music.volume = 0.4;
    music.loop = true;

    /* =====================================
       QUESTIONS
       EDIT THESE WHENEVER YOU WANT
    ===================================== */

    const questions = [
        "Why are you so suspiciously intelligent?",

        "Do you genuinely enjoy my nonsense, or have you simply accepted your fate?",

        "What's one thing you wish people understood about you?",

        "What's something that always makes you smile?",

        "What's your most controversial opinion?",

        "What's something you've never told me?",

        "If you could disappear anywhere for a week, where would you go?",

        "What's one thing you wish you could experience again?",

        "What's something you're secretly proud of?",

        "On a scale of 1 to 10, how annoying is Enola? Choose your answer carefully."
    ];

    /* =====================================
       STATE
    ===================================== */

    let answers = Array(questions.length).fill("");
    let currentQuestion = 0;

    let typingTimer = null;

    /* =====================================
       SHOW PANEL
    ===================================== */

    function showPanel(panel) {
        [
            entrance,
            questionPanel,
            reviewPanel,
            verdictPanel
        ].forEach(element => {
            element.classList.add("hidden");
        });

        panel.classList.remove("hidden");

        screen.scrollTop = 0;
    }

    /* =====================================
       TYPEWRITER EFFECT
    ===================================== */

    function typeQuestion(text) {
        clearInterval(typingTimer);

        questionText.textContent = "";

        const reducedMotion = window.matchMedia(
            "(prefers-reduced-motion: reduce)"
        ).matches;

        if (reducedMotion) {
            questionText.textContent = text;
            questionText.classList.remove("typing");
            return;
        }

        questionText.classList.add("typing");

        let index = 0;

        typingTimer = setInterval(() => {
            questionText.textContent += text.charAt(index);

            index++;

            if (index >= text.length) {
                clearInterval(typingTimer);
                questionText.classList.remove("typing");
            }
        }, 25);
    }

    /* =====================================
       SHOW QUESTION
    ===================================== */

    function showQuestion() {
        showPanel(questionPanel);

        questionNumber.textContent =
            `QUESTION ${String(currentQuestion + 1).padStart(2, "0")}`;

        progress.textContent =
            `${currentQuestion + 1} OF ${questions.length} QUESTIONS`;

        progressFill.style.width =
            `${((currentQuestion + 1) / questions.length) * 100}%`;

        answerBox.value = answers[currentQuestion];

        previousBtn.disabled = currentQuestion === 0;

        nextBtn.textContent =
            currentQuestion === questions.length - 1
                ? "REVIEW ANSWERS →"
                : "NEXT QUESTION →";

        typeQuestion(questions[currentQuestion]);
    }

    /* =====================================
       SAVE ANSWER
    ===================================== */

    function saveAnswer() {
        answers[currentQuestion] = answerBox.value;
    }

    answerBox.addEventListener("input", saveAnswer);

    /* =====================================
       NEXT QUESTION
    ===================================== */

    nextBtn.addEventListener("click", () => {
        saveAnswer();

        if (currentQuestion < questions.length - 1) {
            currentQuestion++;
            showQuestion();
        } else {
            showReview();
        }
    });

    /* =====================================
       PREVIOUS QUESTION
    ===================================== */

    previousBtn.addEventListener("click", () => {
        saveAnswer();

        if (currentQuestion > 0) {
            currentQuestion--;
            showQuestion();
        }
    });

    /* =====================================
       REVIEW ANSWERS
    ===================================== */

    function showReview() {
        clearInterval(typingTimer);

        reviewList.innerHTML = "";

        questions.forEach((question, index) => {
            const item = document.createElement("div");
            item.className = "interrogation-review-item";

            const heading = document.createElement("h3");
            heading.textContent =
                `${index + 1}. ${question}`;

            const response = document.createElement("p");

            response.textContent =
                answers[index].trim() || "No statement provided.";

            item.append(heading, response);

            reviewList.appendChild(item);
        });

        showPanel(reviewPanel);
    }

    /* =====================================
       EDIT ANSWERS
    ===================================== */

    editBtn.addEventListener("click", () => {
        currentQuestion = 0;
        showQuestion();
    });

    /* =====================================
       FINAL VERDICT
    ===================================== */

    submitBtn.addEventListener("click", () => {
        showPanel(verdictPanel);
    });

    /* =====================================
       DOWNLOAD CASE FILE
    ===================================== */

    downloadBtn.addEventListener("click", () => {
        const lines = [
            "THE GENTLEMAN'S PRIVATE ARCHIVE",
            "",
            "OFFICIAL INTERROGATION CASE FILE",
            "CASE NO. 001",
            "",
            "SUBJECT: GODFATHER",
            "INVESTIGATOR: ENOLA",
            "",
            "========================================",
            ""
        ];

        questions.forEach((question, index) => {
            lines.push(
                `QUESTION ${index + 1}`,
                question,
                "",
                "STATEMENT:",
                answers[index].trim() || "No statement provided.",
                "",
                "----------------------------------------",
                ""
            );
        });

        lines.push(
            "FINAL VERDICT:",
            "GUILTY",
            "",
            "SENTENCE:",
            "Continued association with Enola.",
            "",
            "No appeals will be entertained."
        );

        const content = lines.join("\n");

        const blob = new Blob(
            [content],
            {
                type: "text/plain;charset=utf-8"
            }
        );

        const url = URL.createObjectURL(blob);

        const link = document.createElement("a");

        link.href = url;
        link.download = "Godfather_Interrogation_Case_File.txt";

        document.body.appendChild(link);

        link.click();

        link.remove();

        setTimeout(() => {
            URL.revokeObjectURL(url);
        }, 1000);
    });

    /* =====================================
       RESET INTERROGATION
    ===================================== */

    function resetInterrogation() {
        clearInterval(typingTimer);

        answers = Array(questions.length).fill("");
        currentQuestion = 0;

        answerBox.value = "";
    }

    restartBtn.addEventListener("click", () => {
        resetInterrogation();
        showPanel(entrance);
    });

    /* =====================================
       MUSIC
    ===================================== */

    function stopMusic() {
        music.pause();
        music.currentTime = 0;
    }

    function startMusic() {
        if (typeof stopAllMusic === "function") {
            stopAllMusic();
        }

        music.currentTime = 0;

        if (!music.src) return;

        music.play().catch(() => {
            console.info(
                "Interrogation music awaits user interaction."
            );
        });
    }

    /* =====================================
       OPEN ROOM
    ===================================== */

    openBtn.addEventListener("click", () => {
        resetInterrogation();

        if (typeof showScreen === "function") {
            showScreen(screen);
        } else {
            screen.classList.remove("hidden");
        }

        screen.hidden = false;
        screen.classList.remove("hidden");

        showPanel(entrance);

        startMusic();
    });

    /* =====================================
       BEGIN INTERROGATION
    ===================================== */

    beginBtn.addEventListener("click", () => {
        currentQuestion = 0;
        showQuestion();
    });

    /* =====================================
       RETURN TO ARCHIVE
    ===================================== */

    backBtn.addEventListener("click", () => {
        clearInterval(typingTimer);

        stopMusic();

        if (typeof returnToArchive === "function") {
            returnToArchive();
        } else {
            screen.classList.add("hidden");
        }
    });

    /* =====================================
       REGISTER WITH EXISTING MUSIC SYSTEM
    ===================================== */

    // Register only if these arrays exist in your main script.

    if (typeof screens !== "undefined" &&
        Array.isArray(screens) &&
        !screens.includes(screen)) {
        screens.push(screen);
    }

    if (typeof allMusic !== "undefined" &&
        Array.isArray(allMusic) &&
        !allMusic.includes(music)) {
        allMusic.push(music);
    }

})();
/* =========================================
   EVIDENCE BOARD
========================================= */

(() => {
    "use strict";

    const $ = id => document.getElementById(id);

    const screen = $("evidenceBoardScreen");
    const openBtn = $("evidenceBoardBtn");
    const backBtn = $("evidenceBackBtn");

    const gallery = $("evidenceGallery");
    const progress = $("evidenceProgress");
    const verdict = $("evidenceVerdict");

    const lightbox = $("evidenceLightbox");
    const lightboxImage = $("evidenceLightboxImage");
    const lightboxNumber = $("evidenceLightboxNumber");
    const lightboxTitle = $("evidenceLightboxTitle");
    const lightboxNote = $("evidenceLightboxNote");

    const closeBtn = $("evidenceCloseBtn");
    const previousBtn = $("evidencePreviousBtn");
    const nextBtn = $("evidenceNextBtn");

    const music = $("evidenceMusic");

    if (!screen || !openBtn || !gallery || !music) {
        console.warn("Evidence Board elements missing.");
        return;
    }

    /* =====================================
       EVIDENCE DATA
    ===================================== */

    const evidence = [
        {
            title: "The Capital L",
            image: "evidence/e1.jpeg",
            note:
                "You told me you Loved me!! And you used a capital L instead of a small one, which obviously means you meant it!. Don't even try explaining this one away !!"
        },
        {
            title: "The Suspicious Picture",
            image: "evidence/e2.jpeg",
            note:
                "Remember when you sent me that picture saying the bite down there seemed insufficient...? Yeah, I still blush about it till this day!."
        },
        {
            title: "Baby Girl",
            image: "evidence/e3.jpeg",
            note:
                "You called me baby girl!! I don't think you understand how funny it is that I have actual evidence of this. I'm never letting you forget it!!"
        },
        {
            title: "The Lyric Excuse",
            image: "evidence/e4.jpeg",
            note:
                "You said it was just a lyric, but I'm not convinced. You can keep saying that, but I've already decided you meant it!!"
        },
        {
            title: "The First Love You",
            image: "evidence/e5.jpeg",
            note:
                "The first time you told me 'love you'!! You probably thought I'd forget, but unfortunately for you, I have screenshots."
        }
    ];

    /* =====================================
       STATE
    ===================================== */

    let examined = new Set();
    let currentIndex = 0;
    let previousFocus = null;

    /* =====================================
       MUSIC
       REUSE EXISTING HAPPINESS AUDIO
    ===================================== */

    const happinessAudio = Array.from(
        document.querySelectorAll("audio")
    ).find(audio => {
        const source =
            audio.currentSrc ||
            audio.querySelector("source")?.src ||
            audio.src ||
            "";

        return source.toLowerCase().includes("happiness");
    });

    if (happinessAudio) {
        music.src =
            happinessAudio.currentSrc ||
            happinessAudio.querySelector("source")?.src ||
            happinessAudio.src;
    } else {
        console.warn(
            "Happiness audio not found. Set evidenceMusic.src to its existing file path."
        );
    }

    music.volume = 0.4;
    music.loop = true;

    function startMusic() {
        if (typeof stopAllMusic === "function") {
            stopAllMusic();
        }

        if (!music.src) return;

        music.currentTime = 0;

        music.play().catch(() => {
            console.info("Evidence music awaits interaction.");
        });
    }

    function stopMusic() {
        music.pause();
        music.currentTime = 0;
    }

    /* =====================================
       GALLERY
    ===================================== */

    function renderGallery() {
        gallery.innerHTML = "";

        evidence.forEach((item, index) => {
            const card = document.createElement("button");

            card.type = "button";
            card.className = "evidence-card";

            if (examined.has(index)) {
                card.classList.add("examined");
            }

            const image = document.createElement("img");
            image.src = item.image;
            image.alt = `Evidence ${index + 1}: ${item.title}`;
            image.loading = "lazy";

            const title = document.createElement("span");
            title.className = "evidence-card-title";
            title.textContent = item.title;

            const status = document.createElement("span");
            status.className = "evidence-card-status";

            status.textContent = examined.has(index)
                ? "EXAMINED"
                : "CLICK TO EXAMINE";

            card.append(image, title, status);

            card.addEventListener("click", () => {
                openEvidence(index);
            });

            gallery.appendChild(card);
        });

        progress.textContent =
            `${examined.size} OF ${evidence.length} PIECES EXAMINED`;

        verdict.classList.toggle(
            "hidden",
            examined.size !== evidence.length
        );
    }

    /* =====================================
       OPEN EVIDENCE
    ===================================== */

    function openEvidence(index) {
        previousFocus = document.activeElement;

        currentIndex = index;
        examined.add(index);

        updateLightbox();
        renderGallery();

        lightbox.classList.remove("hidden");
        closeBtn.focus();
    }

    function updateLightbox() {
        const item = evidence[currentIndex];

        lightboxImage.src = item.image;
        lightboxImage.alt = item.title;

        lightboxNumber.textContent =
            `EVIDENCE ${String(currentIndex + 1).padStart(3, "0")}`;

        lightboxTitle.textContent = item.title;
        lightboxNote.textContent = item.note;
    }

    /* =====================================
       NEXT / PREVIOUS
    ===================================== */

    function changeEvidence(direction) {
        currentIndex =
            (currentIndex + direction + evidence.length)
            % evidence.length;

        examined.add(currentIndex);

        updateLightbox();
        renderGallery();
    }

    previousBtn.addEventListener("click", () => {
        changeEvidence(-1);
    });

    nextBtn.addEventListener("click", () => {
        changeEvidence(1);
    });

    /* =====================================
       CLOSE VIEWER
    ===================================== */

    function closeLightbox() {
        lightbox.classList.add("hidden");

        if (previousFocus?.isConnected) {
            previousFocus.focus();
        }

        if (examined.size === evidence.length) {
            verdict.scrollIntoView({
                behavior: "smooth",
                block: "center"
            });
        }
    }

    closeBtn.addEventListener("click", closeLightbox);

    lightbox.addEventListener("click", event => {
        if (event.target === lightbox) {
            closeLightbox();
        }
    });

    document.addEventListener("keydown", event => {
        if (lightbox.classList.contains("hidden")) return;

        if (event.key === "Escape") closeLightbox();
        if (event.key === "ArrowLeft") changeEvidence(-1);
        if (event.key === "ArrowRight") changeEvidence(1);

        if (event.key === "Tab") {
            const controls = [
                closeBtn,
                previousBtn,
                nextBtn
            ];

            const index = controls.indexOf(document.activeElement);

            if (event.shiftKey && index <= 0) {
                event.preventDefault();
                controls[controls.length - 1].focus();
            } else if (
                !event.shiftKey &&
                index === controls.length - 1
            ) {
                event.preventDefault();
                controls[0].focus();
            }
        }
    });

    /* =====================================
       OPEN ROOM
    ===================================== */

    openBtn.addEventListener("click", () => {
        examined = new Set();

        if (typeof showScreen === "function") {
            showScreen(screen);
        }

        screen.hidden = false;
        screen.classList.remove("hidden");

        renderGallery();
        startMusic();

        screen.scrollTop = 0;
    });

    /* =====================================
       RETURN TO ARCHIVE
    ===================================== */

    backBtn.addEventListener("click", () => {
        lightbox.classList.add("hidden");
        stopMusic();

        if (typeof returnToArchive === "function") {
            returnToArchive();
        } else {
            screen.classList.add("hidden");
        }
    });

    /* =====================================
       REGISTER WITH EXISTING SYSTEM
    ===================================== */

    if (
        typeof screens !== "undefined" &&
        Array.isArray(screens) &&
        !screens.includes(screen)
    ) {
        screens.push(screen);
    }

    if (
        typeof allMusic !== "undefined" &&
        Array.isArray(allMusic) &&
        !allMusic.includes(music)
    ) {
        allMusic.push(music);
    }

    renderGallery();

})();
/* =========================================
   THE FINAL CONFESSION
========================================= */

(() => {
    "use strict";

    const $ = id => document.getElementById(id);

    const screen = $("finalConfessionScreen");
    const openBtn = $("finalConfessionBtn");
    const backBtn = $("confessionBackBtn");

    const entrance = $("confessionEntrance");
    const letterPanel = $("confessionLetter");

    const envelope = $("confessionEnvelope");
    const breakSealBtn = $("confessionOpenBtn");

    const letterContent = $("confessionLetterContent");

    const resealBtn = $("confessionResealBtn");
    const returnBtn = $("confessionReturnBtn");

    const music = $("confessionMusic");

    if (!screen || !openBtn || !music) {
        console.warn("Final Confession elements missing.");
        return;
    }

    /* =====================================
       YOUR FINAL LETTER
       EDIT THIS WHENEVER YOU WANT
    ===================================== */

    const confessionParagraphs = [
        "Well, well, well.",
        "Look who finally reached the end ",
        "Hiii Godfather!!",
        "I hope you've enjoyed this very unnecessary collection of things I made specifically to bother you.",
        "And before you ask, yes, I really did spend all this time putting everything together.",
        "Was it necessary? Probably not.",
        "Did I enjoy doing it? Absolutely.",
        "I wanted to give you something that was a little strange, a little funny, and very much me.",
        "Something that reminded you of our conversations and all the ridiculous things we've talked about.",
        "But underneath all the jokes, I wanted you to know something.",
        "I really appreciate you.",
        "More than I probably say.",
        "You've become someone whose presence I genuinely enjoy, and I hope you know that.",
        "I hope this archive made you laugh at least once.",
        "And if it didn't, please pretend it did because I've worked very hard ",
        "Anyway, thank you for being you.",
        "I'm really glad you're my Friend.",
      
        "With lots of love,",
        "Your favourite nuisance,",
        "Enola "
    ];

    /* =====================================
       DISPLAY LETTER
    ===================================== */

    function renderLetter() {
        letterContent.innerHTML = "";

        confessionParagraphs.forEach((text, index) => {
            const paragraph = document.createElement("p");
            paragraph.textContent = text;

            if (index === confessionParagraphs.length - 1) {
                paragraph.classList.add("signature");
            }

            letterContent.appendChild(paragraph);
        });
    }

    /* =====================================
       MUSIC
    ===================================== */

    music.volume = 0.4;
    music.loop = true;

    function startMusic() {
        if (typeof stopAllMusic === "function") {
            stopAllMusic();
        }

        music.currentTime = 0;

        music.play().catch(() => {
            console.info("Confession music awaits interaction.");
        });
    }

    function stopMusic() {
        music.pause();
        music.currentTime = 0;
    }

    /* =====================================
       SHOW PANELS
    ===================================== */

    function showEntrance() {
        letterPanel.classList.add("hidden");
        entrance.classList.remove("hidden");

        envelope.classList.remove("opening");

        screen.scrollTop = 0;
    }

    function showLetter() {
        entrance.classList.add("hidden");
        letterPanel.classList.remove("hidden");

        renderLetter();

        screen.scrollTop = 0;
    }

    /* =====================================
       OPEN LETTER
    ===================================== */

    let opening = false;
    let openingTimer = null;

    function openLetter() {
        if (opening) return;

        opening = true;

        envelope.classList.add("opening");

        openingTimer = setTimeout(() => {
            showLetter();
            opening = false;
        }, 850);
    }

    envelope.addEventListener("click", openLetter);
    breakSealBtn.addEventListener("click", openLetter);

    /* =====================================
       RESEAL LETTER
    ===================================== */

    resealBtn.addEventListener("click", () => {
        clearTimeout(openingTimer);
        opening = false;
        showEntrance();
    });

    /* =====================================
       RETURN TO ARCHIVE
    ===================================== */

    function leaveRoom() {
        clearTimeout(openingTimer);
        opening = false;

        stopMusic();

        if (typeof returnToArchive === "function") {
            returnToArchive();
        } else {
            screen.classList.add("hidden");
        }
    }

    backBtn.addEventListener("click", leaveRoom);
    returnBtn.addEventListener("click", leaveRoom);

    /* =====================================
       OPEN ROOM
    ===================================== */

    openBtn.addEventListener("click", () => {
        clearTimeout(openingTimer);
        opening = false;

        if (typeof showScreen === "function") {
            showScreen(screen);
        }

        screen.hidden = false;
        screen.classList.remove("hidden");

        showEntrance();
        startMusic();
    });

    /* =====================================
       REGISTER WITH EXISTING SYSTEM
    ===================================== */

    if (
        typeof screens !== "undefined" &&
        Array.isArray(screens) &&
        !screens.includes(screen)
    ) {
        screens.push(screen);
    }

    if (
        typeof allMusic !== "undefined" &&
        Array.isArray(allMusic) &&
        !allMusic.includes(music)
    ) {
        allMusic.push(music);
    }

})();

/* =========================================
   THE LISTENING OBLIGATION
========================================= */

(() => {
    "use strict";

    const $ = id => document.getElementById(id);

    const screen = $("listeningObligationScreen");
    const openBtn = $("listeningObligationBtn");
    const backBtn = $("listeningBackBtn");

    const audio = $("listeningAudio");

    const tracksContainer = $("listeningTracks");
    const songCount = $("listeningSongCount");

    const mainPlay = $("listeningMainPlay");
    const playPause = $("listeningPlayPause");

    const previousBtn = $("listeningPrevious");
    const nextBtn = $("listeningNext");

    const shuffleBtn = $("listeningShuffle");
    const repeatBtn = $("listeningRepeat");

    const seek = $("listeningSeek");
    const volume = $("listeningVolume");

    const currentTimeLabel = $("listeningCurrentTime");
    const durationLabel = $("listeningDuration");

    const nowTitle = $("listeningNowTitle");
    const nowArtist = $("listeningNowArtist");

    const equalizer = $("listeningEqualizer");

    if (!screen || !openBtn || !audio || !tracksContainer) {
        console.warn("Listening Obligation elements missing.");
        return;
    }

    /* =====================================
       SONG LIST
       Filename must match your actual MP3.
    ===================================== */

    const songs = [
        {
            title: "Les",
            artist: "Childish Gambino",
            file: "les.mp3"
        },
        {
            title: "Heartbeat",
            artist: "Childish Gambino",
            file: "heartbeat.mp3"
        },
        {
            title: "3005",
            artist: "Childish Gambino",
            file: "3005.mp3"
        },
        {
            title: "Me and Your Mama",
            artist: "Childish Gambino",
            file: "meandyourmama.mp3"
        },
        {
            title: "Letter Home",
            artist: "Childish Gambino",
            file: "Letter Home.mp3"
        },
        {
            title: "Pink Toes",
            artist: "Childish Gambino, Jhené Aiko",
            file: "pinktoes.mp3"
        },
        {
            title: "Chanel",
            artist: "Frank Ocean",
            file: "chanel.mp3"
        },
        {
            title: "D>E>A>T>H>M>E>T>A>L",
            artist: "Panchiko",
            file: "deathmetal.mp3"
        },
        {
            title: "C U Girl",
            artist: "Steve Lacy",
            file: "cugirl.mp3"
        },
        {
            title: "N Side",
            artist: "Steve Lacy",
            file: "nside.mp3"
        },
        {
            title: "Infrunami",
            artist: "Steve Lacy",
            file: "infrunami.mp3"
        },
        {
            title: "Bad Habit",
            artist: "Steve Lacy",
            file: "badhabit.mp3"
        },
        {
            title: "Attracted to You",
            artist: "PinkPantheress",
            file: "attractedtoyou.mp3"
        },
        {
            title: "Apple Cider",
            artist: "beabadoobee",
            file: "applecider.mp3"
        },
        {
            title: "Birds Don't Sing",
            artist: "TV Girl",
            file: "birdsdontsing.mp3"
        },
        {
            title: "Tek It",
            artist: "Cafuné",
            file: "tekit.mp3"
        },
        {
            title: "Slow Dance",
            artist: "Clairo",
            file: "slowdance.mp3"
        },
        {
            title: "Are You Bored Yet?",
            artist: "Wallows, Clairo",
            file: "areyouboredyet.mp3"
        },
        {
            title: "Take Me Home",
            artist: "PinkPantheress",
            file: "takemehome.mp3"
        },
        {
            title: "Beaches",
            artist: "beabadoobee",
            file: "beaches.mp3"
        },
        {
            title: "Neon Kitchen",
            artist: "Devon Hendryx",
            file: "neonkitchens.mp3"
        },
        {
            title: "Some",
            artist: "Steve Lacy",
            file: "some.mp3"
        },
        {
            title: "do ya like x resonance",
            artist: "Childish Gambino",
            // IMPORTANT: Correct this filename if needed.
            file: "doyalikexresonance.mp3"
        },
        {
            title: "Harness Your Hopes - B-side",
            artist: "Pavement",
            file: "harnessyourhopes.mp3"
        },
        {
            title: "Louise",
            artist: "TV Girl",
            file: "Louise.mp3"
        },
        {
            title: "Wavy (Interlude)",
            artist: "SZA, James Fauntleroy",
            file: "wavy.mp3"
        },
        {
            title: "Satellite",
            artist: "Harry Styles",
            file: "satellite.mp3"
        },
        {
            title: "Late Night Talking",
            artist: "Harry Styles",
            file: "latenighttalking.mp3"
        },
        {
            title: "Adore You",
            artist: "Harry Styles",
            file: "adoreyou.mp3"
        },
        {
    title: "What Lovers Do",
    artist: "Maroon 5, SZA",
    file: "whatloversdo.mp3"
}
    ];

    /* =====================================
       STATE
    ===================================== */

    let currentIndex = 0;
    let shuffleEnabled = false;
    let repeatEnabled = false;
    let hasLoadedSong = false;

    audio.volume = 0.65;

    /* =====================================
       HELPERS
    ===================================== */

    function songPath(file) {
        return "myplaylist/" + encodeURIComponent(file);
    }

    function formatTime(seconds) {
        if (!Number.isFinite(seconds) || seconds < 0) {
            return "0:00";
        }

        const minutes = Math.floor(seconds / 60);
        const remaining = Math.floor(seconds % 60);

        return `${minutes}:${String(remaining).padStart(2, "0")}`;
    }

    function stopOtherMusic() {
        document.querySelectorAll("audio").forEach(other => {
            if (other !== audio) {
                other.pause();
            }
        });
    }

    function updatePlayButtons() {
        const playing = !audio.paused;

        mainPlay.textContent = playing ? "❚❚" : "▶";
        playPause.textContent = playing ? "❚❚" : "▶";

        mainPlay.setAttribute(
            "aria-label",
            playing ? "Pause playlist" : "Play playlist"
        );

        playPause.setAttribute(
            "aria-label",
            playing ? "Pause" : "Play"
        );

        equalizer.classList.toggle("playing", playing);
    }

    /* =====================================
       RENDER TRACKS
    ===================================== */

    function renderTracks() {
        tracksContainer.innerHTML = "";

        songs.forEach((song, index) => {
            const button = document.createElement("button");

            button.type = "button";
            button.className = "listening-track";

            if (index === currentIndex && hasLoadedSong) {
                button.classList.add("active");
            }

            const number = document.createElement("span");
            number.className = "listening-track-number";
            number.textContent = index + 1;

            const title = document.createElement("span");
            title.className = "listening-track-title";
            title.textContent = song.title;

            const artist = document.createElement("span");
            artist.className = "listening-track-artist";
            artist.textContent = song.artist;

            const icon = document.createElement("span");
            icon.className = "listening-track-icon";
            icon.textContent =
                index === currentIndex && !audio.paused
                    ? "♫"
                    : "▶";

            button.append(number, title, artist, icon);

            button.addEventListener("click", () => {
                loadSong(index, true);
            });

            tracksContainer.appendChild(button);
        });

        songCount.textContent =
            `${songs.length} songs • Curated by Enola`;
    }

    /* =====================================
       LOAD SONG
    ===================================== */

    function loadSong(index, autoplay = false) {
        currentIndex = index;

        const song = songs[currentIndex];

        audio.src = songPath(song.file);
        audio.load();

        hasLoadedSong = true;

        nowTitle.textContent = song.title;
        nowArtist.textContent = song.artist;

        seek.value = 0;
        currentTimeLabel.textContent = "0:00";
        durationLabel.textContent = "0:00";

        if (autoplay) {
            playAudio();
        }

        renderTracks();
        updatePlayButtons();
    }

    /* =====================================
       PLAY / PAUSE
    ===================================== */

    function playAudio() {
        if (!hasLoadedSong) {
            loadSong(currentIndex, false);
        }

        stopOtherMusic();

        audio.play().catch(error => {
            console.warn("Unable to play audio:", error);
        });
    }

    function togglePlay() {
        if (audio.paused) {
            playAudio();
        } else {
            audio.pause();
        }
    }

    mainPlay.addEventListener("click", togglePlay);
    playPause.addEventListener("click", togglePlay);

    /* =====================================
       NEXT / PREVIOUS
    ===================================== */

    function nextSong() {
        if (shuffleEnabled && songs.length > 1) {
            let nextIndex;

            do {
                nextIndex = Math.floor(Math.random() * songs.length);
            } while (nextIndex === currentIndex);

            loadSong(nextIndex, true);
        } else {
            loadSong(
                (currentIndex + 1) % songs.length,
                true
            );
        }
    }

    function previousSong() {
        if (audio.currentTime > 3) {
            audio.currentTime = 0;
            return;
        }

        loadSong(
            (currentIndex - 1 + songs.length) % songs.length,
            true
        );
    }

    nextBtn.addEventListener("click", nextSong);
    previousBtn.addEventListener("click", previousSong);

    /* =====================================
       SHUFFLE
    ===================================== */

    shuffleBtn.addEventListener("click", () => {
        shuffleEnabled = !shuffleEnabled;

        shuffleBtn.setAttribute(
            "aria-pressed",
            String(shuffleEnabled)
        );
    });

    /* =====================================
       REPEAT
    ===================================== */

    repeatBtn.addEventListener("click", () => {
        repeatEnabled = !repeatEnabled;

        audio.loop = repeatEnabled;

        repeatBtn.setAttribute(
            "aria-pressed",
            String(repeatEnabled)
        );

        repeatBtn.style.color =
            repeatEnabled ? "#1ed760" : "#ddd";
    });

    /* =====================================
       PROGRESS BAR
    ===================================== */

    audio.addEventListener("timeupdate", () => {
        currentTimeLabel.textContent =
            formatTime(audio.currentTime);

        if (Number.isFinite(audio.duration) && audio.duration > 0) {
            seek.value =
                (audio.currentTime / audio.duration) * 100;
        }
    });

    audio.addEventListener("loadedmetadata", () => {
        durationLabel.textContent =
            formatTime(audio.duration);
    });

    seek.addEventListener("input", () => {
        if (
            Number.isFinite(audio.duration) &&
            audio.duration > 0
        ) {
            audio.currentTime =
                (Number(seek.value) / 100) * audio.duration;
        }
    });

    /* =====================================
       VOLUME
    ===================================== */

    volume.addEventListener("input", () => {
        audio.volume = Number(volume.value) / 100;
    });

    /* =====================================
       AUTOMATIC NEXT SONG
    ===================================== */

    audio.addEventListener("ended", () => {
        if (!repeatEnabled) {
            nextSong();
        }
    });

    audio.addEventListener("play", () => {
        updatePlayButtons();
        renderTracks();
    });

    audio.addEventListener("pause", () => {
        updatePlayButtons();
        renderTracks();
    });

    audio.addEventListener("error", () => {
        if (hasLoadedSong) {
            console.warn(
                "Could not load:",
                songs[currentIndex].file
            );
        }
    });

    /* =====================================
       OPEN ROOM
    ===================================== */

    openBtn.addEventListener("click", () => {
        if (typeof showScreen === "function") {
            showScreen(screen);
        }

        screen.hidden = false;
        screen.classList.remove("hidden");

        stopOtherMusic();

        if (!hasLoadedSong) {
            loadSong(0, false);
        }

        renderTracks();
        updatePlayButtons();

        screen.scrollTop = 0;
    });

    /* =====================================
       RETURN TO ARCHIVE
    ===================================== */

    backBtn.addEventListener("click", () => {
        audio.pause();

        if (typeof returnToArchive === "function") {
            returnToArchive();
        } else {
            screen.classList.add("hidden");
        }
    });

    /* =====================================
       REGISTER WITH EXISTING SYSTEM
    ===================================== */

    if (
        typeof screens !== "undefined" &&
        Array.isArray(screens) &&
        !screens.includes(screen)
    ) {
        screens.push(screen);
    }

    if (
        typeof allMusic !== "undefined" &&
        Array.isArray(allMusic) &&
        !allMusic.includes(audio)
    ) {
        allMusic.push(audio);
    }

    renderTracks();
    updatePlayButtons();

})();
/* =========================================
   THE DEVOTION CHAMBER
========================================= */

(() => {
    "use strict";

    const $ = id => document.getElementById(id);

    const screen = $("devotionChamberScreen");
    const openBtn = $("devotionChamberBtn");
    const backBtn = $("devotionBackBtn");

    const entrance = $("devotionEntrance");
    const musicRoom = $("devotionMusicRoom");
    const lyricsRoom = $("devotionLyricsRoom");
    const choicesRoom = $("devotionChoicesRoom");
    const noteRoom = $("devotionNoteRoom");
    const endingRoom = $("devotionEndingRoom");

    const enterBtn = $("devotionEnterBtn");

    const audio = $("devotionAudio");
    const vinyl = $("devotionVinyl");
    const playBtn = $("devotionPlayBtn");
    const replayBtn = $("devotionReplayBtn");

    const seek = $("devotionSeek");
    const currentTimeLabel = $("devotionCurrentTime");
    const durationLabel = $("devotionDuration");

    const lyricsBtn = $("devotionLyricsBtn");
    const lyricsBackBtn = $("devotionLyricsBackBtn");
    const lyricsContainer = $("devotionLyricsContainer");

    const choicesBtn = $("devotionChoicesBtn");
    const choicesBackBtn = $("devotionChoicesBackBtn");

    const worshipBtn = $("devotionWorshipBtn");
    const loveBtn = $("devotionLoveBtn");
    const neitherBtn = $("devotionNeitherBtn");
    const choiceResult = $("devotionChoiceResult");

    const personalNote = $("devotionPersonalNote");
    const endingBtn = $("devotionEndingBtn");

    const startAgainBtn = $("devotionStartAgainBtn");
    const finalBackBtn = $("devotionFinalBackBtn");

    const required = [
        screen, openBtn, backBtn,
        entrance, musicRoom, lyricsRoom,
        choicesRoom, noteRoom, endingRoom,
        enterBtn, audio, vinyl, playBtn,
        replayBtn, seek, currentTimeLabel,
        durationLabel, lyricsBtn, lyricsBackBtn,
        lyricsContainer, choicesBtn, choicesBackBtn,
        worshipBtn, loveBtn, neitherBtn,
        choiceResult, personalNote, endingBtn,
        startAgainBtn, finalBackBtn
    ];

    if (required.some(element => !element)) {
        console.warn("Devotion Chamber: HTML elements missing.");
        return;
    }

    /* =====================================
       LYRICS AND TIMESTAMPS

       Replace each "Line" label with the
       corresponding lyric from your notes.

       Times are in seconds.
    ===================================== */

    const syncedLyrics = [
        { time: 29, text: "I'll wait" },
        { time: 34, text: "wait until I'm wear eyed" },
        { time: 40, text: "wait until I'm black inside" },
        { time: 46, text: "wait until I can't" },
        { time: 52, text: "Don't you see?" },
        { time: 57, text: "Your absence sits inside of me" },
        { time: 64, text: "burns and aches and writhes in me" },
        { time: 69, text: "I gotta rip it out" },
        { time: 100, text: "I could stay" },
        { time: 106, text: "stay beside these promises" },
        { time: 112, text: "hold onto what i could get" },
        { time: 117, text: "But is this worship or love?" }
    ];

    /* =====================================
       STATE
    ===================================== */

    let currentLyricIndex = -1;
    let exploredWorship = false;
    let exploredLove = false;
    let noteUnlocked = false;

    audio.volume = 0.55;

    /* =====================================
       PANELS
    ===================================== */

    const panels = [
        entrance,
        musicRoom,
        lyricsRoom,
        choicesRoom,
        noteRoom,
        endingRoom
    ];

    function showPanel(panel) {
        panels.forEach(item => {
            item.classList.add("hidden");
        });

        panel.classList.remove("hidden");
        screen.scrollTop = 0;
    }

    /* =====================================
       MUSIC
    ===================================== */

    function stopOtherMusic() {
        document.querySelectorAll("audio").forEach(other => {
            if (other !== audio) {
                other.pause();
            }
        });
    }

    function playMusic() {
        stopOtherMusic();

        audio.play().catch(error => {
            console.info("Devotion playback unavailable:", error);
        });
    }

    function pauseMusic() {
        audio.pause();
    }

    function stopMusic() {
        audio.pause();
        audio.currentTime = 0;
    }

    function updatePlayer() {
        const playing = !audio.paused;

        playBtn.textContent = playing ? "❚❚" : "▶";
        playBtn.setAttribute(
            "aria-label",
            playing ? "Pause song" : "Play song"
        );

        vinyl.classList.toggle("playing", playing);
    }

    playBtn.addEventListener("click", () => {
        if (audio.paused) {
            playMusic();
        } else {
            pauseMusic();
        }
    });

    replayBtn.addEventListener("click", () => {
        audio.currentTime = 0;
        playMusic();
    });

    audio.addEventListener("play", updatePlayer);
    audio.addEventListener("pause", updatePlayer);
    audio.addEventListener("ended", updatePlayer);

    /* =====================================
       TIME
    ===================================== */

    function formatTime(seconds) {
        if (!Number.isFinite(seconds) || seconds < 0) {
            return "0:00";
        }

        const minutes = Math.floor(seconds / 60);
        const remaining = Math.floor(seconds % 60);

        return `${minutes}:${String(remaining).padStart(2, "0")}`;
    }

    audio.addEventListener("loadedmetadata", () => {
        durationLabel.textContent = formatTime(audio.duration);
    });

    audio.addEventListener("timeupdate", () => {
        currentTimeLabel.textContent = formatTime(audio.currentTime);

        if (Number.isFinite(audio.duration) && audio.duration > 0) {
            seek.value = (audio.currentTime / audio.duration) * 100;
        }

        updateLyrics();
    });

    seek.addEventListener("input", () => {
        if (Number.isFinite(audio.duration) && audio.duration > 0) {
            audio.currentTime =
                (Number(seek.value) / 100) * audio.duration;

            updateLyrics();
        }
    });

    /* =====================================
       RENDER LYRICS
    ===================================== */

    function renderLyrics() {
        lyricsContainer.innerHTML = "";

        syncedLyrics.forEach((lyric, index) => {
            const line = document.createElement("button");

            line.type = "button";
            line.className = "devotion-lyric-line";
            line.textContent = lyric.text;

            line.addEventListener("click", () => {
                audio.currentTime = lyric.time;
                updateLyrics();
                playMusic();
            });

            lyricsContainer.appendChild(line);
        });
    }

    function updateLyrics() {
        const time = audio.currentTime;

        let newIndex = -1;

        for (let i = 0; i < syncedLyrics.length; i++) {
            if (time >= syncedLyrics[i].time) {
                newIndex = i;
            } else {
                break;
            }
        }

        if (newIndex === currentLyricIndex) return;

        currentLyricIndex = newIndex;

        const lines = lyricsContainer.querySelectorAll(
            ".devotion-lyric-line"
        );

        lines.forEach((line, index) => {
    line.classList.toggle(
        "active",
        index === currentLyricIndex
    );

    line.classList.toggle(
        "past",
        index < currentLyricIndex
    );
});

        if (
            currentLyricIndex >= 0 &&
            !lyricsRoom.classList.contains("hidden")
        ) {
            lines[currentLyricIndex].scrollIntoView({
                behavior: window.matchMedia(
                    "(prefers-reduced-motion: reduce)"
                ).matches ? "auto" : "smooth",
                block: "center"
            });
        }
    }

    /* =====================================
       LYRICS ROOM
    ===================================== */

    lyricsBtn.addEventListener("click", () => {
        showPanel(lyricsRoom);
        updateLyrics();
    });

    lyricsBackBtn.addEventListener("click", () => {
        showPanel(musicRoom);
    });

    /* =====================================
       WORSHIP OR LOVE
    ===================================== */

    function showChoiceResult(text) {
        choiceResult.textContent = text;
        choiceResult.classList.remove("hidden");
    }

    function checkSecretUnlock() {
        if (exploredWorship && exploredLove) {
            neitherBtn.classList.remove("hidden");
        }
    }

    worshipBtn.addEventListener("click", () => {
        exploredWorship = true;

        showChoiceResult(
            "Worship is admiration that almost becomes devotion. Sometimes we place things so high above us that we forget they're real."
        );

        checkSecretUnlock();
    });

    loveBtn.addEventListener("click", () => {
        exploredLove = true;

        showChoiceResult(
            "Love is different. It doesn't require perfection. It means seeing the ordinary, complicated parts of something and still choosing to care."
        );

        checkSecretUnlock();
    });

    neitherBtn.addEventListener("click", () => {
        noteUnlocked = true;

        showChoiceResult(
            "Maybe not everything beautiful needs a name."
        );

        const continueBtn = document.createElement("button");
        continueBtn.type = "button";
        continueBtn.className = "devotion-main-button";
        continueBtn.textContent = "A NOTE FROM ENOLA";

        continueBtn.addEventListener("click", () => {
            showPersonalNote();
        });

        choiceResult.appendChild(
            document.createElement("br")
        );

        choiceResult.appendChild(continueBtn);
    });

    choicesBtn.addEventListener("click", () => {
        showPanel(choicesRoom);
    });

    choicesBackBtn.addEventListener("click", () => {
        showPanel(musicRoom);
    });

    /* =====================================
       PERSONAL NOTE
       EDIT THIS WHENEVER YOU WANT
    ===================================== */

    const noteParagraphs = [
        "Hiii Godfather!!",
        "I noticed you've been listening to this song a lot lately.",
        "And honestly, I thought it was cute how attached you've become to it ",
        "So I decided it deserved its own little room.",
        "I don't know exactly what you hear in this song or what it means to you.",
        "But I like that there's something you enjoy enough to keep coming back to.",
        "Anyway, I hope you like this little surprise.",
        "And yes, I really made an entire page for one song.",
        "Enola "
    ];

    function showPersonalNote() {
        if (!noteUnlocked) return;

        personalNote.innerHTML = "";

        noteParagraphs.forEach(text => {
            const paragraph = document.createElement("p");
            paragraph.textContent = text;
            personalNote.appendChild(paragraph);
        });

        showPanel(noteRoom);
    }

    /* =====================================
       ENDING
    ===================================== */

    endingBtn.addEventListener("click", () => {
        showPanel(endingRoom);
    });

    startAgainBtn.addEventListener("click", () => {
        showPanel(musicRoom);
        audio.currentTime = 0;
        currentLyricIndex = -1;
        updateLyrics();
        playMusic();
    });

    /* =====================================
       ENTER CHAMBER
    ===================================== */

    enterBtn.addEventListener("click", () => {
        showPanel(musicRoom);
        playMusic();
    });

    /* =====================================
       RESET ROOM
    ===================================== */

    function resetRoom() {
        exploredWorship = false;
        exploredLove = false;
        noteUnlocked = false;

        currentLyricIndex = -1;

        choiceResult.textContent = "";
        choiceResult.classList.add("hidden");
        neitherBtn.classList.add("hidden");

        stopMusic();
        updateLyrics();
    }

    /* =====================================
       OPEN ROOM
    ===================================== */

    openBtn.addEventListener("click", () => {
        resetRoom();

        if (typeof showScreen === "function") {
            showScreen(screen);
        }

        screen.hidden = false;
        screen.classList.remove("hidden");

        showPanel(entrance);
    });

    /* =====================================
       RETURN TO ARCHIVE
    ===================================== */

    function leaveRoom() {
        stopMusic();

        if (typeof returnToArchive === "function") {
            returnToArchive();
        } else {
            screen.classList.add("hidden");
        }
    }

    backBtn.addEventListener("click", leaveRoom);
    finalBackBtn.addEventListener("click", leaveRoom);

    /* =====================================
       REGISTER WITH EXISTING SYSTEM
    ===================================== */

    if (
        typeof screens !== "undefined" &&
        Array.isArray(screens) &&
        !screens.includes(screen)
    ) {
        screens.push(screen);
    }

    if (
        typeof allMusic !== "undefined" &&
        Array.isArray(allMusic) &&
        !allMusic.includes(audio)
    ) {
        allMusic.push(audio);
    }

    renderLyrics();
    updatePlayer();

})();
