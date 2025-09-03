
const TranslationAPI = (() => {
  const API_KEY = "AIzaSyBSpoH29Pt4_uhUCZx9DjiVhVWqLCmdQnM"; // 🔑 Google API Key
  const BASE_URL = `https://translation.googleapis.com/language/translate/v2`;

  async function translate({ text, source = "en", target = "es" }) {
    if (!text?.trim()) return "";

    const body = {
      q: text,
      source,
      target,
      format: "text"
    };

    const res = await fetch(`${BASE_URL}?key=${API_KEY}`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(body)
    });

    if (!res.ok) {
      const msg = await res.text().catch(() => res.statusText);
      throw new Error(`Translation failed: ${res.status} ${msg}`);
    }

    const data = await res.json();
    return data.data.translations[0].translatedText;
  }

  // Get list of supported languages
  async function languages() {
    const res = await fetch(`${BASE_URL}/languages?key=${API_KEY}&target=en`);
    if (!res.ok) return [];
    const data = await res.json();
    return data.data.languages; // array of { language: "es", name: "Spanish" }
  }

  return { translate, languages };
})();
