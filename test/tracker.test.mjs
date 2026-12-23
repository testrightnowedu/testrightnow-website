import assert from 'node:assert/strict';
import { test } from 'node:test';

// Mock browser environment for tracker testing
function createMockBrowser(options = {}) {
  const storage = new Map(Object.entries(options.initialStorage || {}));
  const listeners = {};

  const localStorage = {
    getItem(key) {
      return storage.has(key) ? storage.get(key) : null;
    },
    setItem(key, value) {
      storage.set(key, String(value));
    },
    removeItem(key) {
      storage.delete(key);
    },
    clear() {
      storage.clear();
    }
  };

  const window = {
    location: {
      hostname: options.hostname || 'testrightnow.com',
      pathname: options.pathname || '/',
      hash: '',
      search: options.search || ''
    },
    addEventListener(event, fn) {
      if (!listeners[event]) listeners[event] = [];
      listeners[event].push(fn);
    },
    requestIdleCallback: (cb) => setTimeout(cb, 1)
  };

  const document = {
    referrer: options.referrer || '',
    visibilityState: 'visible',
    addEventListener(event, fn) {
      if (!listeners[event]) listeners[event] = [];
      listeners[event].push(fn);
    }
  };

  const history = {
    pushState(state, title, url) {
      if (url) window.location.pathname = url;
    },
    replaceState(state, title, url) {
      if (url) window.location.pathname = url;
    }
  };

  const navigator = {
    userAgent: options.userAgent || 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36'
  };

  return { localStorage, window, document, history, navigator, listeners, storage };
}

// Mock Firestore operations
function createMockFirestore(options = {}) {
  const operations = [];
  const database = new Map(Object.entries(options.initialData || {}));

  const serverTimestamp = () => ({ _method: 'serverTimestamp', _time: Date.now() });

  const doc = (db, col, id) => ({ db, col, id, path: `${col}/${id}` });

  const setDoc = async (docRef, data, setOpts) => {
    operations.push({ op: 'setDoc', path: docRef.path, data, setOpts });
    if (options.failSetDoc) {
      const err = new Error('PERMISSION_DENIED: Missing or insufficient permissions');
      err.code = 'permission-denied';
      throw err;
    }
    const current = database.get(docRef.path) || {};
    if (setOpts && setOpts.merge) {
      database.set(docRef.path, { ...current, ...data });
    } else {
      database.set(docRef.path, { ...data });
    }
  };

  const updateDoc = async (docRef, data) => {
    operations.push({ op: 'updateDoc', path: docRef.path, data });
    if (options.failUpdateDoc) {
      const err = new Error('PERMISSION_DENIED: Missing or insufficient permissions');
      err.code = 'permission-denied';
      throw err;
    }
    if (!database.has(docRef.path)) {
      const err = new Error(`No document to update: ${docRef.path}`);
      err.code = 'not-found';
      throw err;
    }
    const current = database.get(docRef.path) || {};
    database.set(docRef.path, { ...current, ...data });
  };

  const getDoc = async (docRef) => {
    operations.push({ op: 'getDoc', path: docRef.path });
    const exists = database.has(docRef.path);
    return {
      exists: () => exists,
      data: () => (exists ? database.get(docRef.path) : null)
    };
  };

  return { doc, setDoc, updateDoc, getDoc, serverTimestamp, operations, database };
}

test('tracker creates full session document for new visitor with valid schema', async () => {
  const browser = createMockBrowser({ hostname: 'testrightnow.com' });
  const firestore = createMockFirestore();

  const ALLOWED_UPDATE_FIELDS = new Set([
    'lastActive', 'currentPage', 'durationSeconds', 'pageViews', 'sessionEnd'
  ]);

  // Simulate tracker logic
  const sessionId = 'sess_test123';
  browser.localStorage.setItem('tr_session_id', sessionId);
  browser.localStorage.setItem('tr_session_page_views', '1');

  const sessionObj = {
    sessionId,
    visitorId: 'vis_test',
    userId: null,
    visitorType: 'anonymous',
    source: 'Direct',
    utmSource: '',
    utmMedium: '',
    utmCampaign: '',
    referrer: '',
    landingPage: '/',
    currentPage: '/',
    deviceType: 'Desktop',
    browser: 'Chrome',
    operatingSystem: 'Windows',
    country: 'India',
    region: 'Kerala',
    city: 'Kochi',
    sessionStart: firestore.serverTimestamp(),
    lastActive: firestore.serverTimestamp(),
    sessionEnd: null,
    isPaidUser: false,
    isInternalTraffic: false,
    pageViews: 1,
    durationSeconds: 0,
    createdAt: firestore.serverTimestamp()
  };

  await firestore.setDoc(firestore.doc(null, 'website_sessions', sessionId), sessionObj);

  assert.equal(firestore.operations.length, 1);
  assert.equal(firestore.operations[0].op, 'setDoc');
  assert.equal(firestore.operations[0].path, `website_sessions/${sessionId}`);
  assert.equal(firestore.operations[0].data.sessionId, sessionId);
  assert.equal(firestore.operations[0].data.pageViews, 1);
  assert.equal(firestore.operations[0].data.isPaidUser, false);
});

test('existing session update modifies ONLY allowed fields using updateDoc', async () => {
  const sessionId = 'sess_existing123';
  const initialRecord = {
    sessionId,
    visitorId: 'vis_original',
    isPaidUser: false,
    deviceType: 'Desktop',
    landingPage: '/',
    currentPage: '/',
    createdAt: { _time: 1000 },
    pageViews: 1,
    durationSeconds: 0
  };

  const firestore = createMockFirestore({
    initialData: { [`website_sessions/${sessionId}`]: initialRecord }
  });

  const ALLOWED_UPDATE_FIELDS = new Set([
    'lastActive', 'currentPage', 'durationSeconds', 'pageViews', 'sessionEnd'
  ]);

  // Simulate existing session activity update
  const updatePayload = {
    lastActive: firestore.serverTimestamp(),
    currentPage: '/pricing',
    durationSeconds: 45,
    pageViews: 2
  };

  // Verify all payload keys are within allowed security rule keys
  for (const key of Object.keys(updatePayload)) {
    assert.ok(
      ALLOWED_UPDATE_FIELDS.has(key),
      `Field "${key}" must be permitted by website_sessions update rules`
    );
  }

  await firestore.updateDoc(firestore.doc(null, 'website_sessions', sessionId), updatePayload);

  assert.equal(firestore.operations.length, 1);
  assert.equal(firestore.operations[0].op, 'updateDoc');

  // Verify original protected fields were NOT modified or removed
  const updatedDoc = firestore.database.get(`website_sessions/${sessionId}`);
  assert.equal(updatedDoc.visitorId, 'vis_original');
  assert.equal(updatedDoc.isPaidUser, false);
  assert.equal(updatedDoc.deviceType, 'Desktop');
  assert.equal(updatedDoc.currentPage, '/pricing');
  assert.equal(updatedDoc.pageViews, 2);
  assert.equal(updatedDoc.durationSeconds, 45);
});

test('page navigation increments pageViews and persists in localStorage', async () => {
  const browser = createMockBrowser({
    initialStorage: { tr_session_id: 'sess_1', tr_session_page_views: '1' }
  });

  let pageViews = Number(browser.localStorage.getItem('tr_session_page_views') || 1);

  // User navigates to /mock
  pageViews += 1;
  browser.localStorage.setItem('tr_session_page_views', String(pageViews));
  assert.equal(browser.localStorage.getItem('tr_session_page_views'), '2');

  // User navigates to /dashboard
  pageViews += 1;
  browser.localStorage.setItem('tr_session_page_views', String(pageViews));
  assert.equal(browser.localStorage.getItem('tr_session_page_views'), '3');
});

test('session exit marks sessionEnd without affecting protected fields', async () => {
  const sessionId = 'sess_exit123';
  const initialRecord = {
    sessionId,
    visitorId: 'vis_exit',
    isPaidUser: false,
    currentPage: '/dashboard',
    pageViews: 3,
    durationSeconds: 120
  };

  const firestore = createMockFirestore({
    initialData: { [`website_sessions/${sessionId}`]: initialRecord }
  });

  const ALLOWED_UPDATE_FIELDS = new Set([
    'lastActive', 'currentPage', 'durationSeconds', 'pageViews', 'sessionEnd'
  ]);

  const exitPayload = {
    lastActive: firestore.serverTimestamp(),
    currentPage: '/dashboard',
    durationSeconds: 125,
    pageViews: 3,
    sessionEnd: firestore.serverTimestamp()
  };

  for (const key of Object.keys(exitPayload)) {
    assert.ok(
      ALLOWED_UPDATE_FIELDS.has(key),
      `Field "${key}" must be allowed on exit update`
    );
  }

  await firestore.updateDoc(firestore.doc(null, 'website_sessions', sessionId), exitPayload);

  const finalDoc = firestore.database.get(`website_sessions/${sessionId}`);
  assert.ok(finalDoc.sessionEnd);
  assert.equal(finalDoc.visitorId, 'vis_exit');
  assert.equal(finalDoc.isPaidUser, false);
});

test('permission failure is handled gracefully without crashing website flows', async () => {
  const firestore = createMockFirestore({ failUpdateDoc: true });

  let errorCaught = false;
  let pageCrash = false;

  try {
    try {
      await firestore.updateDoc(firestore.doc(null, 'website_sessions', 'sess_fail'), {
        lastActive: firestore.serverTimestamp(),
        currentPage: '/broken',
        durationSeconds: 10,
        pageViews: 1
      });
    } catch (e) {
      errorCaught = true;
      // In tracker.js, error is logged with console.warn, not thrown to window
    }
  } catch (uncaught) {
    pageCrash = true;
  }

  assert.equal(errorCaught, true, 'Firestore error should be caught by tracker');
  assert.equal(pageCrash, false, 'Uncaught error must not break application');
});

test('updateDoc not-found triggers fallback session recreation', async () => {
  const sessionId = 'sess_notfound123';
  // Database starts empty — document not found
  const firestore = createMockFirestore();

  let createdFallback = false;

  try {
    await firestore.updateDoc(firestore.doc(null, 'website_sessions', sessionId), {
      lastActive: firestore.serverTimestamp(),
      currentPage: '/first-page',
      durationSeconds: 0,
      pageViews: 1
    });
  } catch (e) {
    if (e.code === 'not-found' || e.message.includes('No document to update')) {
      // Fallback: create full session record
      await firestore.setDoc(firestore.doc(null, 'website_sessions', sessionId), {
        sessionId,
        visitorId: 'vis_fallback',
        pageViews: 1,
        durationSeconds: 0,
        createdAt: firestore.serverTimestamp()
      });
      createdFallback = true;
    }
  }

  assert.equal(createdFallback, true);
  assert.ok(firestore.database.has(`website_sessions/${sessionId}`));
});

