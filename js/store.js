/* Storage layer: IndexedDB (primary) with localStorage fallback.
   Each collection is saved as one record keyed by its name. Save status is reported honestly. */
(function () {
  const DB_NAME = 'ie-career-lab';
  const DB_VER = 1;
  const STORE = 'collections';
  const LS_PREFIX = 'iecl:';
  const SCHEMA = 3;

  const COLLECTIONS = {
    notes: [], intern: [], reviews: [], attempts: [], lessons: {}, plans: {}, kpi: [],
    interviews: [], challenges: {}, stories: [], jobs: [], ideas: [], meta: {},
    /* schema 3: Life OS + 4,000 Weeks time tracker + resume. One shared model: goals are the hub that
       time entries, tasks, habits, vision items and goal logs point to via goalId. */
    time: [], timer: {}, goals: [], goalLogs: [], tasks: [], habits: [], habitLog: {}, vision: [],
    planner: {}, reflections: [], journals: [], weekGoals: [], yearReviews: {}, life: {}, resume: {}
  };

  let db = null;
  let mode = 'memory';
  const listeners = new Set();
  const status = { state: 'idle', last: null, error: null, mode: 'memory' };
  const pending = new Set();
  let timer = null;

  function emit() { listeners.forEach((fn) => { try { fn({ ...status }); } catch (e) { /* ignore */ } }); }
  function setStatus(state, error) { status.state = state; status.error = error || null; if (state === 'saved') status.last = new Date(); status.mode = mode; emit(); }

  function openIDB() {
    return new Promise((resolve, reject) => {
      if (!('indexedDB' in window)) return reject(new Error('IndexedDB not available'));
      let req;
      try { req = indexedDB.open(DB_NAME, DB_VER); } catch (e) { return reject(e); }
      req.onupgradeneeded = () => { const d = req.result; if (!d.objectStoreNames.contains(STORE)) d.createObjectStore(STORE); };
      req.onsuccess = () => resolve(req.result);
      req.onerror = () => reject(req.error || new Error('open failed'));
      req.onblocked = () => reject(new Error('IndexedDB blocked'));
    });
  }
  function idbGetAll() {
    return new Promise((resolve, reject) => {
      const out = {};
      const tx = db.transaction(STORE, 'readonly');
      const st = tx.objectStore(STORE);
      const req = st.openCursor();
      req.onsuccess = () => { const c = req.result; if (c) { out[c.key] = c.value; c.continue(); } };
      tx.oncomplete = () => resolve(out);
      tx.onerror = () => reject(tx.error);
    });
  }
  function idbPut(entries) {
    return new Promise((resolve, reject) => {
      const tx = db.transaction(STORE, 'readwrite');
      const st = tx.objectStore(STORE);
      entries.forEach(([k, v]) => st.put(v, k));
      tx.oncomplete = () => resolve();
      tx.onerror = () => reject(tx.error || new Error('write failed'));
      tx.onabort = () => reject(tx.error || new Error('write aborted'));
    });
  }
  function lsGetAll() {
    const out = {};
    Object.keys(COLLECTIONS).forEach((k) => { const raw = localStorage.getItem(LS_PREFIX + k); if (raw) out[k] = JSON.parse(raw); });
    return out;
  }
  function lsPut(entries) { entries.forEach(([k, v]) => localStorage.setItem(LS_PREFIX + k, JSON.stringify(v))); }

  const Store = {
    data: JSON.parse(JSON.stringify(COLLECTIONS)),
    SCHEMA,
    COLLECTIONS: Object.keys(COLLECTIONS),
    status,
    onStatus(fn) { listeners.add(fn); fn({ ...status }); },
    async init() {
      let loaded = {};
      try {
        db = await openIDB();
        loaded = await idbGetAll();
        mode = 'indexeddb';
      } catch (e) {
        try { loaded = lsGetAll(); localStorage.setItem(LS_PREFIX + '_probe', '1'); localStorage.removeItem(LS_PREFIX + '_probe'); mode = 'localstorage'; }
        catch (e2) { mode = 'memory'; status.error = 'เบราว์เซอร์นี้ไม่อนุญาตให้บันทึกข้อมูล ข้อมูลจะหายเมื่อปิดหน้า'; }
      }
      Object.keys(COLLECTIONS).forEach((k) => {
        if (loaded[k] !== undefined && loaded[k] !== null) this.data[k] = loaded[k];
      });
      this.migrate();
      status.mode = mode;
      status.state = mode === 'memory' ? 'failed' : 'idle';
      if (this.data.meta.lastSaved) status.last = new Date(this.data.meta.lastSaved);
      emit();
      return mode;
    },
    migrate() {
      const m = this.data.meta;
      if (!m.schema) { m.schema = SCHEMA; m.created = m.created || new Date().toISOString(); }
      if (m.schema < 2) {
        /* v1 → v2: ensure every note has srs + links fields */
        (this.data.notes || []).forEach((n) => { n.links = n.links || []; });
        m.schema = 2;
      }
      if (m.schema < 3) {
        /* v2 → v3: new collections start empty; Life OS seeds (the user's own 10 goals) are added once by life-core */
        Object.keys(COLLECTIONS).forEach((k) => { if (this.data[k] === undefined || this.data[k] === null) this.data[k] = JSON.parse(JSON.stringify(COLLECTIONS[k])); });
        m.schema = 3;
      }
      if (!m.startDate) m.startDate = new Date().toISOString().slice(0, 10);
    },
    touch(...names) {
      names.forEach((n) => pending.add(n));
      setStatus('saving');
      clearTimeout(timer);
      timer = setTimeout(() => this.flush(), 250);
    },
    async flush() {
      if (!pending.size) return true;
      this.data.meta.lastSaved = new Date().toISOString();
      pending.add('meta');
      const entries = [...pending].map((k) => [k, this.data[k]]);
      pending.clear();
      try {
        if (mode === 'indexeddb') await idbPut(entries);
        else if (mode === 'localstorage') lsPut(entries);
        else throw new Error('ไม่มีที่เก็บข้อมูลถาวรในเบราว์เซอร์นี้');
        setStatus('saved');
        return true;
      } catch (e) {
        entries.forEach(([k]) => pending.add(k));
        setStatus('failed', (e && e.message) || 'บันทึกไม่สำเร็จ');
        return false;
      }
    },
    async replaceAll(obj) {
      Object.keys(COLLECTIONS).forEach((k) => { this.data[k] = obj[k] !== undefined ? obj[k] : JSON.parse(JSON.stringify(COLLECTIONS[k])); });
      this.migrate();
      Object.keys(COLLECTIONS).forEach((k) => pending.add(k));
      setStatus('saving');
      return this.flush();
    },
    exportObject(only) {
      const keys = only && only.length ? only : Object.keys(COLLECTIONS);
      const data = {};
      keys.forEach((k) => { data[k] = this.data[k]; });
      return { app: 'IE Career Lab', schema: SCHEMA, exportedAt: new Date().toISOString(), collections: keys, data };
    },
    async estimate() {
      try { if (navigator.storage && navigator.storage.estimate) return await navigator.storage.estimate(); } catch (e) { /* ignore */ }
      return null;
    },
    async persist() {
      try { if (navigator.storage && navigator.storage.persist) return await navigator.storage.persist(); } catch (e) { /* ignore */ }
      return false;
    }
  };
  window.addEventListener('beforeunload', () => { if (pending.size) Store.flush(); });
  document.addEventListener('visibilitychange', () => { if (document.visibilityState === 'hidden' && pending.size) Store.flush(); });
  window.Store = Store;
})();
