window.RUWA_CONFIG = {
  SUPABASE_URL: "https://ksixzzgjggpzhwwqmqw.supabase.co",
  SUPABASE_ANON_KEY: "",
  CONTACTS: {
    whatsapp: "01044163738",
    phone: "01039861228",
    cash: "01039861228",
    instapay: "01009585672"
  },
  GRADES: [
    "الأول الابتدائي", "الثاني الابتدائي", "الثالث الابتدائي",
    "الرابع الابتدائي", "الخامس الابتدائي", "السادس الابتدائي",
    "الأول الإعدادي", "الثاني الإعدادي", "الثالث الإعدادي",
    "الأول الثانوي", "الثاني الثانوي", "الثالث الثانوي"
  ],
  SECRET_SETTINGS_KEY: "ruwa-secret"
};

(function () {
  const SESSION_KEY = "ruwa_session_v1";

  function getStore(key) {
    try {
      return JSON.parse(localStorage.getItem("ruwa_" + key) || "[]");
    } catch (_) {
      return [];
    }
  }

  function setStore(key, val) {
    try {
      localStorage.setItem("ruwa_" + key, JSON.stringify(val));
    } catch (_) {}
  }

  window.ruwaDB = {
    get: getStore,
    set: setStore,
    getSession() {
      try {
        return JSON.parse(localStorage.getItem(SESSION_KEY) || "null");
      } catch (_) {
        return null;
      }
    },
    setSession(user) {
      try {
        localStorage.setItem(SESSION_KEY, JSON.stringify(user));
      } catch (_) {}
    },
    clearSession() {
      try {
        localStorage.removeItem(SESSION_KEY);
      } catch (_) {}
    }
  };

  const cfg = window.RUWA_CONFIG || {};
  const isJwtKey = typeof cfg.SUPABASE_ANON_KEY === "string" && cfg.SUPABASE_ANON_KEY.startsWith("eyJ");
  if (window.supabase && cfg.SUPABASE_URL && isJwtKey) {
    try {
      window.ruwaClient = window.supabase.createClient(cfg.SUPABASE_URL, cfg.SUPABASE_ANON_KEY);
    } catch (_) {
      window.ruwaClient = null;
    }
  } else {
    window.ruwaClient = null;
  }
})();
