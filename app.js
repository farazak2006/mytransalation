// public/js/app.js

(function () {
  // Each language page must define window.TARGET_LANG and window.LANG_LABEL
  const target = window.TARGET_LANG || "es";
  const label = window.LANG_LABEL || target;

  // Elements
  const title = document.getElementById("title");
  const badge = document.getElementById("badge");
  const input = document.getElementById("input");
  const output = document.getElementById("output");
  const btnTranslate = document.getElementById("btn-translate");
  const btnCopy = document.getElementById("btn-copy");
  const btnSpeak = document.getElementById("btn-speak");
  const btnClear = document.getElementById("btn-clear");
  const linkHome = document.getElementById("home-link");
  const voiceSelect = document.getElementById("voice-select");

  // Set headings/labels
  if (title) title.textContent = `English → ${label}`;
  if (badge)  badge.textContent = `Target: ${label} (${target})`;

  let speaking = false;
  let voicesReady = false;

  // Speech synthesis: populate voices
  function populateVoices() {
    const voices = speechSynthesis.getVoices();
    if (!voices?.length) return;
    voicesReady = true;

    // Filter voices for target language if possible
    const filtered = voices.filter(v => v.lang?.toLowerCase().startsWith(target.toLowerCase()));
    const list = filtered.length ? filtered : voices;

    voiceSelect.innerHTML = "";
    for (const v of list) {
      const opt = document.createElement("option");
      opt.value = v.name;
      opt.textContent = `${v.name} (${v.lang})`;
      voiceSelect.appendChild(opt);
    }
  }

  if ("speechSynthesis" in window) {
    speechSynthesis.onvoiceschanged = populateVoices;
    populateVoices();
  }

  // Actions
  btnTranslate?.addEventListener("click", async () => {
    btnTranslate.disabled = true;
    btnTranslate.textContent = "Translating…";
    output.value = "";

    try {
      const text = input.value;
      const translated = await TranslationAPI.translate({
        text,
        source: "en",
        target
      });
      output.value = translated;
    } catch (err) {
      output.value = `⚠️ ${err.message}`;
    } finally {
      btnTranslate.disabled = false;
      btnTranslate.textContent = "Translate";
    }
  });

  btnCopy?.addEventListener("click", async () => {
    if (!output.value) return;
    await navigator.clipboard.writeText(output.value);
    btnCopy.textContent = "Copied!";
    setTimeout(() => (btnCopy.textContent = "Copy"), 1000);
  });

  btnSpeak?.addEventListener("click", () => {
    if (!("speechSynthesis" in window)) {
      alert("Speech synthesis not supported in this browser.");
      return;
    }
    if (speaking) {
      speechSynthesis.cancel();
      speaking = false;
      btnSpeak.textContent = "Speak";
      return;
    }
    if (!output.value.trim()) return;

    const utter = new SpeechSynthesisUtterance(output.value);
    const chosen = Array.from(voiceSelect.options).find(o => o.selected)?.value;
    if (chosen) {
      const voice = speechSynthesis.getVoices().find(v => v.name === chosen);
      if (voice) utter.voice = voice;
    }
    utter.lang = target; // may not match BCP-47 exactly for some langs
    utter.onend = () => {
      speaking = false;
      btnSpeak.textContent = "Speak";
    };
    speaking = true;
    btnSpeak.textContent = "Stop";
    speechSynthesis.speak(utter);
  });

  btnClear?.addEventListener("click", () => {
    input.value = "";
    output.value = "";
    input.focus();
  });

  linkHome?.addEventListener("click", (e) => {
    // no special handling needed; file link
  });
})();
