// Firebase Config (TestRightNow project)
const firebaseConfig = {
  apiKey: "AIzaSyB2oCVNej7VAU4RYOAibOmB9tvjJOUwTJA",
  authDomain: "testrightnow-admin.firebaseapp.com",
  projectId: "testrightnow-admin",
  storageBucket: "testrightnow-admin.firebasestorage.app",
  messagingSenderId: "886273790862",
  appId: "1:886273790862:web:308ed4030f157f7e9b4adf",
};

let app, db, auth, setDoc, updateDoc, doc, serverTimestamp, getDoc, onAuthStateChanged;

// --- 1. Bot Filtering ---
const BOT_REGEX = /GoogleBot|BingBot|Ahrefs|Semrush|YandexBot|DuckDuckBot|Crawler|Spider/i;

async function bootstrapAnalytics() {
  if (BOT_REGEX.test(navigator.userAgent)) {
    console.log("[Analytics] Bot detected. Tracking disabled.");
    return;
  }

  try {
    const [appMod, firestoreMod, authMod] = await Promise.all([
      import("https://www.gstatic.com/firebasejs/10.8.0/firebase-app.js"),
      import("https://www.gstatic.com/firebasejs/10.8.0/firebase-firestore.js"),
      import("https://www.gstatic.com/firebasejs/10.8.0/firebase-auth.js")
    ]);

    app = appMod.initializeApp(firebaseConfig);
    db = firestoreMod.getFirestore(app);
    auth = authMod.getAuth(app);
    doc = firestoreMod.doc;
    setDoc = firestoreMod.setDoc;
    updateDoc = firestoreMod.updateDoc;
    serverTimestamp = firestoreMod.serverTimestamp;
    getDoc = firestoreMod.getDoc;
    onAuthStateChanged = authMod.onAuthStateChanged;

    initTracker();
  } catch (e) {
    console.error("[Analytics] Core analytics initialization failed:", e);
  }
}

const idleCallback = window.requestIdleCallback || function(cb) {
  const start = Date.now();
  return setTimeout(function() {
    cb({
      didTimeout: false,
      timeRemaining: function() { return Math.max(0, 50 - (Date.now() - start)); }
    });
  }, 1);
};

idleCallback(() => {
  bootstrapAnalytics();
}, { timeout: 2000 });

function initTracker() {
  // --- 1.5. Internal Traffic Filtering ---
  // IMPORTANT: Explicit production allowlist — these hosts are NEVER internal traffic.
  // This prevents substring matches like "test" from incorrectly flagging testrightnow.com.
  const PRODUCTION_HOSTS = [
    "testrightnow.com",
    "www.testrightnow.com",
    "app.testrightnow.com"
  ];
  const hostname = window.location.hostname;
  const isProductionHost = PRODUCTION_HOSTS.some(h => hostname === h || hostname.endsWith("." + h));

  const isLocalhost = hostname === "localhost" ||
                      hostname === "127.0.0.1" ||
                      hostname.endsWith(".local") ||
                      hostname.includes("192.168.") ||
                      hostname.includes("10.0.");
  // NOTE: Do NOT use hostname.includes("test") — it would match testrightnow.com.
  const isStaging = hostname.includes("staging") ||
                    hostname.includes("github.io");
  const isInternalTraffic = isProductionHost ? false : (isLocalhost || isStaging);

  // --- 2. Identity & Session Setup ---
  const SESSION_TIMEOUT = 30 * 60 * 1000; // 30 minutes
  const urlParams = new URLSearchParams(window.location.search);
  
  // visitorId setup (persistent in localStorage)
  let visitorId = localStorage.getItem("tr_visitor_id");
  if (!visitorId) {
    visitorId = "vis_" + generateId();
    localStorage.setItem("tr_visitor_id", visitorId);
  }

  // sessionId setup (session-based, adopt refSessionId or renew on timeout)
  let sessionId = localStorage.getItem("tr_session_id");
  let lastActive = Number(localStorage.getItem("tr_session_last_active") || 0);
  const now = Date.now();
  let isNewSession = false;
  let pageViews = Number(localStorage.getItem("tr_session_page_views") || 0);

  // --- Configuration Management ---
  const DEFAULT_CONFIG = {
    version: 0,
    heartbeat: { intervalMs: 180000, idleTimeoutMs: 300000 },
    featureFlags: { analyticsEnabled: true, instagramEnabled: true }
  };
  
  let analyticsConfig = { ...DEFAULT_CONFIG };
  try {
    const cached = localStorage.getItem("tr_analytics_config");
    if (cached) {
      const parsed = JSON.parse(cached);
      // Check 24 hour expiry
      if (Date.now() - parsed.timestamp < 24 * 60 * 60 * 1000) {
        analyticsConfig = parsed.config;
      }
    }
  } catch (error) {
    console.warn("[Analytics] Cached configuration is invalid and will be ignored.", error);
  }
  
  async function loadRemoteConfig() {
    try {
      const configDoc = await getDoc(doc(db, "system_settings", "analytics"));
      if (configDoc.exists()) {
        const remoteConfig = configDoc.data();
        if (remoteConfig.version > analyticsConfig.version || !localStorage.getItem("tr_analytics_config")) {
          analyticsConfig = remoteConfig;
          localStorage.setItem("tr_analytics_config", JSON.stringify({
            timestamp: Date.now(),
            config: analyticsConfig
          }));
        }
      }
    } catch (e) {
      console.warn("[Analytics] Config fetch failed, using fallback.", e);
    }
  }

  let sessionStartTime = Number(localStorage.getItem("tr_session_start_time") || 0);

  const urlSessionId = urlParams.get("refSessionId");
  
  if (urlSessionId) {
    // Adopt session ID from url parameter (cross-domain migration)
    sessionId = urlSessionId;
    localStorage.setItem("tr_session_id", sessionId);
    localStorage.setItem("tr_session_last_active", String(now));
    sessionStartTime = now;
    localStorage.setItem("tr_session_start_time", String(sessionStartTime));
    pageViews = 1;
    localStorage.setItem("tr_session_page_views", "1");
    isNewSession = true; // Flag to check location and create initial record
  } else if (!sessionId || (now - lastActive > SESSION_TIMEOUT)) {
    // Generate new session ID
    sessionId = "sess_" + generateId();
    localStorage.setItem("tr_session_id", sessionId);
    localStorage.setItem("tr_session_last_active", String(now));
    sessionStartTime = now;
    localStorage.setItem("tr_session_start_time", String(sessionStartTime));
    pageViews = 1;
    localStorage.setItem("tr_session_page_views", "1");
    isNewSession = true;
  } else {
    // Keep existing session, update last active
    localStorage.setItem("tr_session_last_active", String(now));
    if (pageViews < 1) {
      pageViews = 1;
      localStorage.setItem("tr_session_page_views", "1");
    }
  }

  // Determine origin (marketing vs app)
  const isApp = window.location.hostname === "app.testrightnow.com";
  const origin = isApp ? "app" : "marketing";

  // Attribution priority: 1. UTM, 2. Referrer, 3. Direct
  const referrer = document.referrer || "";
  const isExternalReferrer = referrer && !referrer.includes(window.location.hostname);
  
  const utmSource = urlParams.get("utm_source") || "";
  const utmMedium = urlParams.get("utm_medium") || "";
  const utmCampaign = urlParams.get("utm_campaign") || "";
  
  let source = "Direct";
  if (utmSource) {
    if (utmSource.toLowerCase().includes("google")) source = "Google Ads";
    else if (utmSource.toLowerCase().includes("facebook") || utmSource.toLowerCase().includes("meta")) source = "Meta Ads";
    if (analyticsConfig.featureFlags?.instagramEnabled) {
      if (utmSource.toLowerCase().includes("instagram") || utmSource.toLowerCase().includes("ig")) source = "Instagram";
    }
    else if (utmSource.toLowerCase().includes("email")) source = "Email";
    else source = utmSource;
  } else if (isExternalReferrer) {
    if (analyticsConfig.featureFlags?.instagramEnabled && referrer.includes("instagram.com")) source = "Instagram";
    else source = "Referral";
  }

  // Device Signature Info
  const deviceDetails = getDeviceDetails();

  // Session state in memory
  let cachedLocation = JSON.parse(localStorage.getItem("tr_location") || "null");
  let userId = localStorage.getItem("tr_user_id") || null;
  localStorage.removeItem("tr_user_email");
  let visitorType = localStorage.getItem("tr_visitor_type") || "anonymous";
  let isPaidUser = localStorage.getItem("tr_is_paid") === "true";

  // Initialize session record if new
  if (isNewSession) {
    createSessionRecord();
  }

  // Initial page track
  trackPageView(true);

  // Initial config load (async, won't block)
  loadRemoteConfig();

  // Set up SPA tracking listeners
  interceptHistory();
  window.addEventListener("popstate", () => trackPageView(false));

  // --- Idle Detection & Intelligent Heartbeat ---
  let isIdle = false;
  let idleTimer = null;
  
  function resetIdle() {
    isIdle = false;
    if (idleTimer) clearTimeout(idleTimer);
    idleTimer = setTimeout(() => { isIdle = true; }, analyticsConfig.heartbeat?.idleTimeoutMs || 300000);
  }

  // Bind activity listeners
  ["mousemove", "keydown", "scroll", "click"].forEach(evt => 
    document.addEventListener(evt, resetIdle, { passive: true })
  );
  resetIdle();

  // Set up Page Visibility and Unload listeners
  window.addEventListener("beforeunload", handlePageExit);
  document.addEventListener("visibilitychange", () => {
    if (document.visibilityState === "hidden") {
      handlePageExit();
    } else {
      resetIdle();
      // Instantly update when returning to tab
      updateSessionActivity(true);
    }
  });

  // Intelligent Heartbeat (throttled, checks every 30s but only updates if active and interval elapsed)
  setInterval(() => {
    if (!isIdle && analyticsConfig.featureFlags?.analyticsEnabled) {
      updateSessionActivity();
    }
  }, 30000);

  // Listen to Authentication State
  onAuthStateChanged(auth, async (user) => {
    if (user) {
      userId = user.uid;
      visitorType = "student";
      localStorage.setItem("tr_user_id", userId);
      localStorage.setItem("tr_visitor_type", visitorType);

      // Check paid status
      try {
        const userSnap = await getDoc(doc(db, "users", user.uid));
        if (userSnap.exists()) {
          const userData = userSnap.data();
          isPaidUser = userData.paymentStatus === "paid";
          localStorage.setItem("tr_is_paid", String(isPaidUser));

          // Log auth event
          const createdTime = userData.createdAt ? userData.createdAt.toDate().getTime() : 0;
          const isNewSignup = (Date.now() - createdTime < 15 * 60 * 1000); // Signed up in last 15m
          
          if (isNewSignup) {
            logEvent("signup_completed", { method: "firebase_auth" });
          } else {
            logEvent("login", { method: "firebase_auth" });
          }
        }
      } catch (e) {
        console.error("[Analytics] Error fetching user entitlements:", e);
      }
    }
  });

  // Expose trackEvent globally
  window.trackEvent = function(name, category = "Custom", label = "", value = null) {
    logEvent(name, { category, label, value });
  };

  // --- Core Functions ---

  async function createSessionRecord() {
    let country = "Unknown";
    let region = "Unknown";
    let city = "Unknown";

    if (cachedLocation) {
      country = cachedLocation.country;
      region = cachedLocation.region;
      city = cachedLocation.city;
    } else {
      try {
        const res = await fetch("https://ipapi.co/json/");
        const geo = await res.json();
        if (geo && !geo.error) {
          country = geo.country_name || "Unknown";
          region = geo.region || "Unknown";
          city = geo.city || "Unknown";
          
          cachedLocation = { country, region, city };
          localStorage.setItem("tr_location", JSON.stringify(cachedLocation));
        }
      } catch (e) {
        console.warn("[Analytics] Geolocation fetch failed:", e);
      }
    }

    const sessionObj = {
      sessionId,
      visitorId,
      userId,
      visitorType,
      source,
      utmSource,
      utmMedium,
      utmCampaign,
      referrer,
      landingPage: window.location.pathname + window.location.hash,
      currentPage: window.location.pathname + window.location.hash,
      deviceType: deviceDetails.type,
      browser: deviceDetails.browser,
      operatingSystem: deviceDetails.os,
      country,
      region,
      city,
      sessionStart: serverTimestamp(),
      lastActive: serverTimestamp(),
      sessionEnd: null,
      isPaidUser,
      isInternalTraffic,
      pageViews: pageViews || 1,
      durationSeconds: 0,
      createdAt: serverTimestamp()
    };

    try {
      await setDoc(doc(db, "website_sessions", sessionId), sessionObj);
      logEvent("session_start", { source, origin });
    } catch (e) {
      console.error("[Analytics] Failed to create session document:", e);
    }
  }

  async function logEvent(eventType, metadata = {}) {
    const eventId = "evt_" + generateId();
    const eventObj = {
      eventId,
      sessionId,
      visitorId,
      userId,
      eventType,
      page: window.location.pathname + window.location.hash,
      metadata,
      timestamp: serverTimestamp()
    };

    // Update session timestamp in localStorage
    localStorage.setItem("tr_session_last_active", String(Date.now()));

    try {
      await setDoc(doc(db, "website_events", eventId), eventObj);
    } catch (e) {
      console.error("[Analytics] Failed to write event:", e);
    }
  }

  function trackPageView(isLanding = false) {
    const page = window.location.pathname + window.location.hash;
    
    if (!isLanding) {
      pageViews += 1;
      localStorage.setItem("tr_session_page_views", String(pageViews));
    }

    // Only track milestone pages
    const isMeaningful = page === "/" || page.includes("/pricing") || page.includes("/signup") || 
                         page.includes("/login") || page.includes("/dashboard") || 
                         page.includes("/mock") || page.includes("/payment") || 
                         page.includes("/profile") || page.includes("/practice") || 
                         page.includes("/test") || page.includes("/exam") || page.includes("premium");

    if (isLanding) {
      logEvent("landing_page_view", { referrer });
    }
    
    if (isMeaningful && !isLanding) {
      if (page.includes("/pricing")) logEvent("pricing_view");
      else if (page.includes("/payment") || page.includes("premium")) logEvent("payment_page_view");
      else if (page.includes("/signup")) logEvent("signup_started");
      else if (page.includes("/practice") || page.includes("/test") || page.includes("/exam") || page.includes("/mock")) logEvent("mock_test_start");
      else if (page.includes("/dashboard")) logEvent("dashboard_first_open");
    }
  }

  let lastHeartbeatTime = Date.now();
  let lastHeartbeatPage = window.location.pathname + window.location.hash;

  async function updateSessionActivity(force = false, isExit = false) {
    const now = Date.now();
    const durationSeconds = Math.max(0, Math.round((now - sessionStartTime) / 1000));
    const currentPage = window.location.pathname + window.location.hash;
    const intervalMs = analyticsConfig.heartbeat?.intervalMs || 180000;
    
    // Only update if interval elapsed OR page changed OR forced
    if (force || now - lastHeartbeatTime >= intervalMs || currentPage !== lastHeartbeatPage) {
      lastHeartbeatTime = now;
      lastHeartbeatPage = currentPage;
      
      localStorage.setItem("tr_session_last_active", String(now));
      
      const updateData = {
        lastActive: serverTimestamp ? serverTimestamp() : new Date(),
        currentPage: currentPage,
        durationSeconds: durationSeconds,
        pageViews: pageViews
      };
      if (isExit) {
        updateData.sessionEnd = serverTimestamp ? serverTimestamp() : new Date();
      }

      try {
        if (updateDoc) {
          await updateDoc(doc(db, "website_sessions", sessionId), updateData);
        } else if (setDoc) {
          await setDoc(doc(db, "website_sessions", sessionId), updateData, { merge: true });
        }
      } catch(e) {
        // If document doesn't exist yet, fallback to creating full session document
        if (e && (e.code === 'not-found' || (e.message && e.message.includes('No document to update')))) {
          try {
            await createSessionRecord();
          } catch (createErr) {
            console.warn("[Analytics] Session creation fallback failed:", createErr);
          }
        } else {
          console.warn("[Analytics] Failed to update session:", e);
        }
      }
    }
  }

  function handlePageExit() {
    updateSessionActivity(true, true);
  }

  // --- Utilities ---

  function generateId() {
    return Math.random().toString(36).substring(2, 15) + Math.random().toString(36).substring(2, 15);
  }

  function getDeviceDetails() {
    const ua = navigator.userAgent;
    let browser = "Unknown Browser";
    let os = "Unknown OS";
    let type = "Desktop";

    if (ua.indexOf("Firefox") > -1) browser = "Firefox";
    else if (ua.indexOf("Chrome") > -1) browser = "Chrome";
    else if (ua.indexOf("Safari") > -1) browser = "Safari";
    else if (ua.indexOf("Edge") > -1) browser = "Edge";

    if (ua.indexOf("Windows") > -1) os = "Windows";
    else if (ua.indexOf("Macintosh") > -1) os = "macOS";
    else if (ua.indexOf("Linux") > -1) os = "Linux";
    else if (ua.indexOf("Android") > -1) os = "Android";
    else if (ua.indexOf("iPhone") > -1) os = "iOS";

    if (/Mobi|Android|iPhone/i.test(ua)) {
      type = "Mobile";
    } else if (/Tablet|iPad/i.test(ua)) {
      type = "Tablet";
    }

    return { os, browser, type };
  }

  function interceptHistory() {
    const pushState = history.pushState;
    history.pushState = function() {
      pushState.apply(this, arguments);
      trackPageView(false);
      updateSessionActivity(true);
    };

    const replaceState = history.replaceState;
    history.replaceState = function() {
      replaceState.apply(this, arguments);
      trackPageView(false);
      updateSessionActivity(true);
    };
  }
}
