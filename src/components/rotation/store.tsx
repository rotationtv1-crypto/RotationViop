import { format } from "date-fns";
import {
  createContext,
  useContext,
  useEffect,
  useRef,
  useState,
  type ReactNode,
} from "react";
import {
  BANK,
  COUNTRIES,
  ROUTES,
  SMS_RATE,
  badgeFor,
  digitsOnly,
  moneyText,
  poolLines,
  pretty,
  routeById,
  smsMeta,
  type Activity,
  type ApiKey,
  type CallerMode,
  type Ivr,
  type RouteId,
  type Ticket,
} from "@/components/rotation/data";

export type PageId =
  | "home"
  | "money"
  | "calls"
  | "sms"
  | "routes"
  | "checks"
  | "history"
  | "plan"
  | "knowledge"
  | "help"
  | "profile"
  | "numbers"
  | "ivr"
  | "api";

type Persisted = {
  page: PageId;
  pro: boolean;
  subscribed: boolean;
  credit: number;
  pin: string;
  country: string;
  callerMode: CallerMode;
  fixedNumber: string;
  poolText: string;
  poolIndex: number;
  lastPresented: string;
  routeId: RouteId;
  twoFa: boolean;
  displayName: string;
  org: string;
  history: Activity[];
  apiKeys: ApiKey[];
  dids: string[];
  ivr: Ivr;
  tickets: Ticket[];
};

const KEY = "rotationcall.v2";

const defaults: Persisted = {
  page: "calls",
  pro: true,
  subscribed: false,
  credit: 24.5,
  pin: "482917",
  country: "US",
  callerMode: "rotate",
  fixedNumber: "14045550110",
  poolText: "14045550110\n12125550144\n13125550173",
  poolIndex: 0,
  lastPresented: "",
  routeId: "east",
  twoFa: false,
  displayName: "Studio desk",
  org: "RotationTV Network",
  history: [
    {
      id: "seed-1",
      kind: "call",
      title: "+1 404 555 0190",
      detail: "From +1 212 555 0144 · Relay East · ROTATE",
      amount: -0.009,
      label: "Today · 2:14 PM",
      report: null,
    },
    {
      id: "seed-2",
      kind: "sms",
      title: "+1 312 555 0173",
      detail: "1 segment · Relay East",
      amount: -0.008,
      label: "Today · 1:02 PM",
      report: null,
    },
    {
      id: "seed-3",
      kind: "topup",
      title: "Balance added",
      detail: "USDT · demo settlement",
      amount: 25,
      label: "Yesterday · 6:40 PM",
      report: null,
    },
  ],
  apiKeys: [],
  dids: ["14045550110", "12125550144"],
  ivr: {
    greeting: "Thanks for calling RotationCall. Choose an option.",
    options: [
      { digit: "1", label: "Talk to the desk", action: "Queue" },
      { digit: "2", label: "Leave a message", action: "Voicemail" },
      { digit: "3", label: "Hear this again", action: "Repeat" },
    ],
  },
  tickets: [],
};

function uid() {
  return `${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 7)}`;
}

function stamp() {
  return format(new Date(), "MMM d, h:mm a");
}

function round4(n: number) {
  return Math.round(n * 10000) / 10000;
}

function presentFrom(s: Persisted):
  | { ok: false; error: string }
  | { ok: true; from: string; badge: "FIXED" | "ROTATE" | "POOL"; lastPresented: string; poolIndex: number } {
  if (s.callerMode === "fixed") {
    const from = digitsOnly(s.fixedNumber);
    if (from.length < 8) return { ok: false, error: "Save a fixed caller ID first." };
    return { ok: true, from, badge: "FIXED", lastPresented: from, poolIndex: s.poolIndex };
  }
  if (s.callerMode === "rotate") {
    const from = BANK[Math.floor(Math.random() * BANK.length)] ?? BANK[0];
    if (!from) return { ok: false, error: "The relay bank is empty." };
    return { ok: true, from, badge: "ROTATE", lastPresented: from, poolIndex: s.poolIndex };
  }
  const lines = poolLines(s.poolText);
  if (!lines.length) return { ok: false, error: "Add at least one number to your pool." };
  const index = s.poolIndex % lines.length;
  const from = lines[index] ?? lines[0];
  if (!from) return { ok: false, error: "Add at least one number to your pool." };
  return {
    ok: true,
    from,
    badge: "POOL",
    lastPresented: from,
    poolIndex: (index + 1) % lines.length,
  };
}

function sanitize(raw: unknown): Persisted {
  if (!raw || typeof raw !== "object") return defaults;
  const parsed = raw as Partial<Persisted>;
  const routeOk = ROUTES.some((route) => route.id === parsed.routeId);
  const countryOk = COUNTRIES.some((country) => country.id === parsed.country);
  return {
    ...defaults,
    ...parsed,
    routeId: routeOk && parsed.routeId ? parsed.routeId : defaults.routeId,
    country: countryOk && parsed.country ? parsed.country : defaults.country,
    history: Array.isArray(parsed.history) ? parsed.history : defaults.history,
    apiKeys: Array.isArray(parsed.apiKeys) ? parsed.apiKeys : defaults.apiKeys,
    dids: Array.isArray(parsed.dids) ? parsed.dids : defaults.dids,
    tickets: Array.isArray(parsed.tickets) ? parsed.tickets : defaults.tickets,
    ivr: parsed.ivr?.greeting && Array.isArray(parsed.ivr.options) ? parsed.ivr : defaults.ivr,
  };
}

type RotationContextValue = {
  state: Persisted;
  toast: string | null;
  pendingGuide: string | null;
  helpTopic: string;
  clearToast: () => void;
  clearPendingGuide: () => void;
  flash: (message: string) => void;
  goto: (page: PageId) => void;
  openGuide: (id: string) => void;
  setHelpTopic: (topic: string) => void;
  activate: () => void;
  deactivate: () => void;
  setPro: (pro: boolean) => void;
  setCountry: (id: string) => void;
  setCallerMode: (mode: CallerMode) => void;
  saveFixed: (raw: string) => void;
  savePool: (text: string) => void;
  clearCaller: () => void;
  placeCall: (toRaw: string) => void;
  sendSms: (toRaw: string, body: string) => void;
  addMoney: (amount: number, method: string) => void;
  setRoute: (id: string) => void;
  newPin: () => void;
  setTwoFa: (on: boolean) => void;
  setDisplayName: (name: string) => void;
  setOrg: (org: string) => void;
  addDid: (raw: string) => void;
  removeDid: (n: string) => void;
  addDidToPool: (n: string) => void;
  createKey: (label: string) => void;
  revokeKey: (id: string) => void;
  addTicket: (topic: string, message: string) => boolean;
  reportActivity: (id: string, reason: string) => void;
  setIvr: (ivr: Ivr) => void;
  copyText: (value: string) => Promise<void>;
};

const RotationContext = createContext<RotationContextValue | null>(null);

export function RotationProvider({ children }: { children: ReactNode }) {
  const [state, setState] = useState<Persisted>(defaults);
  const [booted, setBooted] = useState(false);
  const [toast, setToast] = useState<string | null>(null);
  const [pendingGuide, setPendingGuide] = useState<string | null>(null);
  const [helpTopic, setHelpTopic] = useState("Calls");
  const stateRef = useRef(state);
  stateRef.current = state;

  useEffect(() => {
    try {
      const raw = localStorage.getItem(KEY);
      if (raw) setState(sanitize(JSON.parse(raw)));
    } catch {
      /* keep defaults */
    }
    setBooted(true);
  }, []);

  useEffect(() => {
    if (!booted) return;
    localStorage.setItem(KEY, JSON.stringify(state));
  }, [state, booted]);

  const flash = (message: string) => setToast(message);

  const value: RotationContextValue = {
    state,
    toast,
    pendingGuide,
    helpTopic,
    clearToast: () => setToast(null),
    clearPendingGuide: () => setPendingGuide(null),
    flash,
    goto: (page) => setState((s) => ({ ...s, page })),
    openGuide: (id) => {
      setPendingGuide(id);
      setState((s) => ({ ...s, page: "knowledge" }));
    },
    setHelpTopic,
    activate: () => {
      setState((s) => ({ ...s, subscribed: true }));
      flash("Access plan is on. Calls, SMS, and usage are unlocked.");
    },
    deactivate: () => {
      setState((s) => ({ ...s, subscribed: false }));
      flash("Access plan is off. The gate is back.");
    },
    setPro: (pro) => {
      setState((s) => {
        const blocked = s.page === "numbers" || s.page === "ivr" || s.page === "api";
        return { ...s, pro, page: !pro && blocked ? "home" : s.page };
      });
      flash(pro ? "Professional tools are on." : "Switched to Basic.");
    },
    setCountry: (id) => setState((s) => ({ ...s, country: id })),
    setCallerMode: (mode) => setState((s) => ({ ...s, callerMode: mode })),
    saveFixed: (raw) => {
      const n = digitsOnly(raw);
      if (n.length < 8 || n.length > 32) {
        flash("Use 8 to 32 digits, with the country code.");
        return;
      }
      setState((s) => ({ ...s, fixedNumber: n, callerMode: "fixed", lastPresented: n }));
      flash("Caller ID saved.");
    },
    savePool: (text) => {
      const lines = poolLines(text);
      if (!lines.length) {
        flash("Paste at least one number, digits only.");
        return;
      }
      setState((s) => ({ ...s, poolText: lines.join("\n"), callerMode: "pool", poolIndex: 0 }));
      flash(`Pool saved · ${lines.length} ${lines.length === 1 ? "number" : "numbers"}.`);
    },
    clearCaller: () => {
      setState((s) => ({ ...s, callerMode: "fixed", fixedNumber: "", lastPresented: "" }));
      flash("Caller ID cleared.");
    },
    placeCall: (toRaw) => {
      const to = digitsOnly(toRaw);
      if (to.length < 8) {
        flash("Enter a full number, digits only.");
        return;
      }
      const s = stateRef.current;
      if (!s.subscribed) {
        flash("Activate your access plan to place calls.");
        return;
      }
      const presented = presentFrom(s);
      if (!presented.ok) {
        flash(presented.error);
        return;
      }
      const route = routeById(s.routeId);
      if (s.credit < route.rate) {
        flash("Add money to cover this call.");
        return;
      }
      const item: Activity = {
        id: uid(),
        kind: "call",
        title: pretty(to),
        detail: `From ${pretty(presented.from)} · ${route.name} · ${presented.badge}`,
        amount: -route.rate,
        label: stamp(),
        report: null,
      };
      setState({
        ...s,
        lastPresented: presented.lastPresented,
        poolIndex: presented.poolIndex,
        credit: round4(s.credit - route.rate),
        history: [item, ...s.history].slice(0, 60),
      });
      flash(`Call placed · ${presented.badge} · from ${pretty(presented.from)}`);
    },
    sendSms: (toRaw, body) => {
      const to = digitsOnly(toRaw);
      if (to.length < 8) {
        flash("Enter a destination number.");
        return;
      }
      const meta = smsMeta(body);
      if (!meta.segments) {
        flash("Write a message first.");
        return;
      }
      const s = stateRef.current;
      if (!s.subscribed) {
        flash("Activate your access plan to send SMS.");
        return;
      }
      const route = routeById(s.routeId);
      const cost = round4(meta.segments * SMS_RATE);
      if (s.credit < cost) {
        flash("Add money to cover this message.");
        return;
      }
      const item: Activity = {
        id: uid(),
        kind: "sms",
        title: pretty(to),
        detail: `${meta.segments} segment${meta.segments === 1 ? "" : "s"}${meta.unicode ? " · Unicode" : ""} · ${route.name}`,
        amount: -cost,
        label: stamp(),
        report: null,
      };
      setState({
        ...s,
        credit: round4(s.credit - cost),
        history: [item, ...s.history].slice(0, 60),
      });
      flash(`Message sent · ${moneyText(-cost)}`);
    },
    addMoney: (amount, method) => {
      const s = stateRef.current;
      const item: Activity = {
        id: uid(),
        kind: "topup",
        title: "Balance added",
        detail: `${method} · demo settlement`,
        amount,
        label: stamp(),
        report: null,
      };
      setState({
        ...s,
        credit: round4(s.credit + amount),
        history: [item, ...s.history].slice(0, 60),
      });
      flash(`Added ${moneyText(amount)} · nothing was charged.`);
    },
    setRoute: (id) => {
      const route = routeById(id);
      setState((s) => ({ ...s, routeId: route.id }));
      flash(`${route.name} is the active route · ${route.latency} ms.`);
    },
    newPin: () => {
      const pin = String(Math.floor(100000 + Math.random() * 900000));
      setState((s) => ({ ...s, pin }));
      flash("New support PIN saved on this browser.");
    },
    setTwoFa: (on) => {
      setState((s) => ({ ...s, twoFa: on }));
      flash(on ? "Two-factor authentication is on for this browser." : "Two-factor authentication is off.");
    },
    setDisplayName: (name) => setState((s) => ({ ...s, displayName: name })),
    setOrg: (org) => setState((s) => ({ ...s, org })),
    addDid: (raw) => {
      const n = digitsOnly(raw);
      if (n.length < 8) {
        flash("Enter the number with the country code.");
        return;
      }
      if (stateRef.current.dids.includes(n)) {
        flash("That number is already on the account.");
        return;
      }
      setState((s) => ({ ...s, dids: [...s.dids, n] }));
      flash("Number added.");
    },
    removeDid: (n) => setState((s) => ({ ...s, dids: s.dids.filter((item) => item !== n) })),
    addDidToPool: (n) => {
      const lines = poolLines(stateRef.current.poolText);
      if (!lines.includes(n)) lines.push(n);
      setState((s) => ({ ...s, poolText: lines.join("\n"), callerMode: "pool", poolIndex: 0 }));
      flash("Added to your pool. The dialer badge is POOL.");
    },
    createKey: (label) => {
      const secret = `rc_live_${Math.random().toString(36).slice(2, 10)}${Math.random().toString(36).slice(2, 8)}`;
      const key: ApiKey = {
        id: uid(),
        label: label.trim() || "Desk key",
        secret,
        created: stamp(),
      };
      setState((s) => ({ ...s, apiKeys: [key, ...s.apiKeys] }));
      flash("API key created. It stays in this browser.");
    },
    revokeKey: (id) => {
      setState((s) => ({ ...s, apiKeys: s.apiKeys.filter((key) => key.id !== id) }));
      flash("Key revoked.");
    },
    addTicket: (topic, message) => {
      if (message.trim().length < 8) {
        flash("Add a few more words so the desk can help.");
        return false;
      }
      const ticket: Ticket = {
        id: uid(),
        topic,
        message: message.trim(),
        label: stamp(),
      };
      setState((s) => ({ ...s, tickets: [ticket, ...s.tickets] }));
      flash("Ticket open. This demo keeps it on this device.");
      return true;
    },
    reportActivity: (id, reason) => {
      setState((s) => ({
        ...s,
        history: s.history.map((item) => (item.id === id ? { ...item, report: reason } : item)),
      }));
      flash(`Reported · ${reason}.`);
    },
    setIvr: (ivr) => setState((s) => ({ ...s, ivr })),
    copyText: async (value) => {
      try {
        await navigator.clipboard.writeText(value);
        flash("Copied.");
      } catch {
        flash("Copy failed. Select the value and copy it manually.");
      }
    },
  };

  return <RotationContext.Provider value={value}>{children}</RotationContext.Provider>;
}

export function useRotation() {
  const ctx = useContext(RotationContext);
  if (!ctx) throw new Error("RotationCall is outside its provider");
  return ctx;
}

export function callingFrom(s: Persisted) {
  if (s.callerMode === "rotate") {
    return s.lastPresented ? pretty(s.lastPresented) : "Rotates each call";
  }
  if (s.callerMode === "pool") {
    const lines = poolLines(s.poolText);
    if (!lines.length) return "Pool empty";
    return pretty(lines[s.poolIndex % lines.length] ?? "");
  }
  return digitsOnly(s.fixedNumber).length >= 8 ? pretty(s.fixedNumber) : "Not set";
}

export function modeBadge(s: Persisted) {
  return badgeFor(s.callerMode, s.fixedNumber);
}
