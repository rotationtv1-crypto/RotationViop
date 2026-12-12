import { i as __toESM } from "../_runtime.mjs";
import { K as require_react, b as require_jsx_runtime } from "../_libs/@tanstack/react-router+[...].mjs";
import { _ as Clock, a as Search, b as BookOpen, c as MessageSquare, d as KeyRound, f as House, g as CreditCard, h as Delete, l as Menu, m as GitBranch, n as Wallet, o as Route, p as Hash, r as User, s as Phone, t as X, u as LifeBuoy, v as ChevronRight, y as ChevronLeft } from "../_libs/lucide-react.mjs";
import { t as format } from "../_libs/date-fns.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/routes-dQSGp8Mc.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
var BANK = [
	"14045550110",
	"14045550128",
	"12125550144",
	"13125550173",
	"17025550191"
];
var SMS_RATE = .008;
var COUNTRIES = [
	{
		id: "US",
		label: "United States",
		dial: "1"
	},
	{
		id: "CA",
		label: "Canada",
		dial: "1"
	},
	{
		id: "GB",
		label: "United Kingdom",
		dial: "44"
	}
];
var ROUTES = [
	{
		id: "east",
		name: "Relay East",
		region: "Ashburn",
		rate: .009,
		latency: 42,
		grade: "Premium"
	},
	{
		id: "central",
		name: "Relay Central",
		region: "Dallas",
		rate: .007,
		latency: 58,
		grade: "Standard"
	},
	{
		id: "west",
		name: "Relay West",
		region: "San Jose",
		rate: .011,
		latency: 71,
		grade: "Premium"
	},
	{
		id: "value",
		name: "Relay Value",
		region: "Wholesale",
		rate: .0045,
		latency: 96,
		grade: "Economy"
	}
];
var SIP = {
	server: "sip.rotationcall.invalid",
	extension: "1001",
	username: "desk-1001",
	password: "rc-7h2k-desk"
};
var SUPPORT_NUMBER = "+1 404 555 0199";
function digitsOnly(value, max = 32) {
	return value.replace(/\D/g, "").slice(0, max);
}
function pretty(raw) {
	const d = raw.replace(/\D/g, "");
	if (!d) return "";
	if (d.startsWith("1") && d.length > 1 && d.length <= 11) {
		const rest = d.slice(1);
		return ["+1", ...[
			rest.slice(0, 3),
			rest.slice(3, 6),
			rest.slice(6, 10)
		].filter(Boolean)].join(" ");
	}
	if (d.length <= 10) return ["+1", ...[
		d.slice(0, 3),
		d.slice(3, 6),
		d.slice(6, 10)
	].filter(Boolean)].join(" ");
	return `+${d}`;
}
function poolLines(text) {
	const seen = /* @__PURE__ */ new Set();
	const lines = [];
	for (const line of text.split(/[\n,]+/)) {
		const n = digitsOnly(line);
		if (n.length < 8 || n.length > 32 || seen.has(n)) continue;
		seen.add(n);
		lines.push(n);
	}
	return lines;
}
function routeById(id) {
	return ROUTES.find((route) => route.id === id) ?? ROUTES[0];
}
function badgeFor(mode, fixed) {
	if (mode === "rotate") return "ROTATE";
	if (mode === "pool") return "POOL";
	if (digitsOnly(fixed).length < 8) return "NONE";
	return "FIXED";
}
function balanceText(n) {
	const four = n.toFixed(4);
	return four.endsWith("00") ? `$${n.toFixed(2)}` : `$${four}`;
}
function moneyText(n) {
	const abs = Math.abs(n);
	const body = abs > 0 && abs < .01 ? abs.toFixed(4) : abs.toFixed(2);
	if (n < 0) return `−$${body}`;
	if (n > 0) return `+$${body}`;
	return `$${body}`;
}
function smsMeta(body) {
	const unicode = /[^\u0000-\u007F]/.test(body);
	const per = unicode ? 70 : 160;
	const len = [...body].length;
	const segments = len === 0 ? 0 : Math.ceil(len / per);
	return {
		unicode,
		per,
		len,
		segments,
		price: segments * SMS_RATE
	};
}
function inspectNumber(raw) {
	const d = digitsOnly(raw, 18);
	if (d.length < 8) return {
		ok: false,
		headline: "Too short",
		note: "Include the country code. Caller ID needs at least 8 digits.",
		lines: [{
			k: "Digits",
			v: String(d.length)
		}, {
			k: "Limit",
			v: "32 characters"
		}]
	};
	const toll = /^1?(800|833|844|855|866|877|888)/.test(d);
	const premium = /^1?900/.test(d);
	const nanp = d.length === 10 || d.length === 11 && d.startsWith("1");
	let kind = "International";
	if (premium) kind = "Premium rate";
	else if (toll) kind = "Toll-free";
	else if (nanp) kind = "North America";
	const eligible = !premium && d.length <= 15;
	return {
		ok: eligible,
		headline: eligible ? "Usable as caller ID" : "Not usable as caller ID",
		note: premium ? "Premium-rate numbers are blocked." : "Digits only, country code included, 32 characters at most.",
		lines: [
			{
				k: "Shown as",
				v: pretty(d)
			},
			{
				k: "Digits",
				v: String(d.length)
			},
			{
				k: "Type",
				v: kind
			},
			{
				k: "Caller ID",
				v: eligible ? "Eligible" : "Blocked"
			}
		]
	};
}
var TOPICS = [
	{
		id: "rotation",
		title: "Rotation strategies",
		blurb: "Fix one caller ID, change it on every call, or walk a list you control."
	},
	{
		id: "pools",
		title: "Number pools",
		blurb: "Paste your own numbers. Each call takes the next line."
	},
	{
		id: "devices",
		title: "Devices and SIP",
		blurb: "Use the browser dialer, or register a softphone with the desk login."
	},
	{
		id: "api",
		title: "API",
		blurb: "Create a key, choose what it can touch, and place a first request."
	},
	{
		id: "billing",
		title: "Billing and usage",
		blurb: "Add demo balance, read the plan, and replay call and SMS history."
	},
	{
		id: "security",
		title: "Security",
		blurb: "Turn on a second factor, rotate the support PIN, and keep keys local."
	}
];
var GUIDES = [
	{
		id: "choose-strategy",
		title: "Set the number people see",
		topic: "rotation",
		minutes: 3,
		pro: false,
		popular: true,
		summary: "Fixed caller ID, rotate every call, or rotate from a list you paste.",
		sections: [
			{
				id: "pro",
				heading: "In Pro mode",
				paragraphs: [
					"Open Calls and find the Caller ID panel.",
					"A fixed number. Type the number, digits only, and press Save caller ID.",
					"Rotate number. A different number from the relay bank is used on each call.",
					"Rotate from my numbers. Paste your own numbers, one per line. Each call uses the next one.",
					"Clear caller ID removes the saved setting.",
					"The dialer shows the active choice as FIXED, ROTATE, or POOL."
				]
			},
			{
				id: "basic",
				heading: "In Basic mode",
				paragraphs: ["On the Calls page, use Number people see, then press Save number. Basic always presents that one number."]
			},
			{
				id: "good",
				heading: "Good to know",
				paragraphs: ["Use digits only, with the country code. The caller ID can be up to 32 characters.", "If the other person sees a different number, open History and report the call as Wrong caller ID."]
			}
		]
	},
	{
		id: "wrong-id",
		title: "If they see the wrong number",
		topic: "rotation",
		minutes: 2,
		pro: false,
		popular: false,
		summary: "What the far end should see, and how to flag a mismatch.",
		sections: [{
			id: "expect",
			heading: "What they should see",
			paragraphs: ["FIXED presents the number you saved. ROTATE presents one bank number per call. POOL presents the next line in your list, then advances.", "The toast after Call names the number that was just presented. History keeps the same pair: destination and caller ID."]
		}, {
			id: "report",
			heading: "Report it",
			paragraphs: ["Open History, find the call, and press Wrong caller ID. The row keeps the reason. Nothing is sent off this browser in the preview."]
		}]
	},
	{
		id: "paste-pool",
		title: "Paste a number pool",
		topic: "pools",
		minutes: 2,
		pro: false,
		popular: false,
		summary: "One number per line. RotationCall skips blanks, letters, and duplicates.",
		sections: [{
			id: "paste",
			heading: "Build the list",
			paragraphs: ["Switch to Professional, open Calls, and choose Rotate from my numbers.", "Paste numbers with country codes, one per line. Press Save caller ID. The badge switches to POOL and Calling from shows the next number."]
		}, {
			id: "order",
			heading: "Order",
			paragraphs: ["Pool mode is a round-robin, not a shuffle. Place two calls and the Calling from line steps to the next saved number.", "Owned numbers on the Numbers page can be pushed into the same pool."]
		}]
	},
	{
		id: "clean-list",
		title: "Clean a list before you save",
		topic: "pools",
		minutes: 2,
		pro: false,
		popular: false,
		summary: "What the pool keeps, and what it drops.",
		sections: [{
			id: "rules",
			heading: "Rules",
			paragraphs: ["Letters, spaces, plus signs, and punctuation are stripped. A line shorter than 8 digits is dropped. Duplicates are kept once.", "Run a suspicious line through Number checks first. Premium-rate numbers are refused as caller ID."]
		}]
	},
	{
		id: "sip-login",
		title: "Find your SIP login",
		topic: "devices",
		minutes: 3,
		pro: true,
		popular: true,
		summary: "Server, extension, and the password for a desk phone or softphone.",
		sections: [{
			id: "where",
			heading: "Where it lives",
			paragraphs: ["Professional puts the SIP block on Profile. The values below are for this preview only — the host ends in .invalid and will not register on the public internet.", "Copy the server and username into Zoiper, MicroSIP, Linphone, or a desk phone. Use UDP unless your PBX asks for something else."]
		}]
	},
	{
		id: "browser-call",
		title: "Place a call in the browser",
		topic: "devices",
		minutes: 2,
		pro: false,
		popular: true,
		summary: "The on-screen dialer uses the same caller-ID choice as a phone would.",
		sections: [{
			id: "steps",
			heading: "Steps",
			paragraphs: ["Activate the access plan, then open Calls. Tap the keypad or use the number keys.", "Check Calling from, Route, and Credit. Press the green button. A toast names the mode and the presented number. The charge lands in History."]
		}]
	},
	{
		id: "softphone",
		title: "Connect a softphone",
		topic: "devices",
		minutes: 4,
		pro: true,
		popular: false,
		summary: "Point a softphone at the preview SIP host and confirm the caller ID mode.",
		sections: [{
			id: "setup",
			heading: "Setup",
			paragraphs: [
				"Create an account in the softphone. Domain is the SIP server from Find your SIP login. Username and password match that card.",
				"Set the outbound caller ID in RotationCall, not only in the phone. The desk mode wins: FIXED, ROTATE, or POOL.",
				"If registration fails, the host is .invalid on purpose in this preview. Use the browser dialer to exercise rotation."
			]
		}]
	},
	{
		id: "api-keys",
		title: "Create and manage API keys",
		topic: "api",
		minutes: 3,
		pro: true,
		popular: true,
		summary: "A key stays in this browser. Revoke it when you are done with the demo.",
		sections: [{
			id: "create",
			heading: "Create",
			paragraphs: ["Switch to Professional and open API keys. Name the key and press Create. The secret starts with rc_live_ and is stored only on this device.", "Revoke removes it from the list. There is no server behind the preview, so a revoked key was never live."]
		}]
	},
	{
		id: "first-request",
		title: "Your first API request",
		topic: "api",
		minutes: 3,
		pro: true,
		popular: false,
		summary: "The sample call uses your key and the caller-ID mode already selected on the dialer.",
		sections: [{
			id: "sample",
			heading: "Sample",
			paragraphs: ["The playground sends a demo call through the same path as the dialer. Activate the access plan first or the request is refused.", "caller_id in the sample is fixed, rotate, or pool — the same three modes as Calls."]
		}]
	},
	{
		id: "add-money",
		title: "Add money",
		topic: "billing",
		minutes: 2,
		pro: false,
		popular: true,
		summary: "Top up the preview balance. Nothing is charged to a wallet or card.",
		sections: [{
			id: "topup",
			heading: "Top up",
			paragraphs: ["Open Add money, pick an amount and a settlement label (USDT, TON, or BTC), then confirm. The balance updates immediately and History records the credit.", "This is a simulated balance for the preview. No network payment runs."]
		}]
	},
	{
		id: "plan",
		title: "Your plan and renewals",
		topic: "billing",
		minutes: 2,
		pro: false,
		popular: false,
		summary: "Access unlocks calls, SMS, and usage. Professional unlocks numbers, IVR, and API keys.",
		sections: [{
			id: "plans",
			heading: "Two switches",
			paragraphs: ["Access is the subscription banner. Turn it on from the banner or from My plan. Turn it off again to see the gate return.", "Professional is separate. It does not bill in this preview. It reveals Numbers, IVR Studio, and API keys."]
		}]
	},
	{
		id: "history",
		title: "Read your call and SMS history",
		topic: "billing",
		minutes: 2,
		pro: false,
		popular: false,
		summary: "Every preview call, message, and top-up is listed with the caller ID that was presented.",
		sections: [{
			id: "read",
			heading: "Read it",
			paragraphs: ["Filter History by calls, messages, or top-ups. Call rows can be marked Wrong caller ID.", "Amounts under one cent show four decimal places so a wholesale route does not look free."]
		}]
	},
	{
		id: "two-fa",
		title: "Turn on two-factor authentication",
		topic: "security",
		minutes: 2,
		pro: false,
		popular: true,
		summary: "A second step for this browser. The preview does not text a code.",
		sections: [{
			id: "on",
			heading: "Turn it on",
			paragraphs: ["Open Profile and switch Two-factor authentication. The desk stores the choice with the rest of the preview state.", "Turning it off is the same switch. Sessions on this page are the browser you are using now."]
		}]
	},
	{
		id: "pin-sessions",
		title: "Support PIN and sessions",
		topic: "security",
		minutes: 2,
		pro: false,
		popular: false,
		summary: "The PIN is how phone support finds the desk. It is not the password.",
		sections: [{
			id: "pin",
			heading: "PIN",
			paragraphs: [`Call the desk at ${SUPPORT_NUMBER}. Read the six-digit PIN. Press New PIN to replace it. The new value stays in this browser.`, "Do not send the PIN in an API key or paste it into a softphone password field."]
		}]
	}
];
function guidesFor(topic) {
	return GUIDES.filter((guide) => guide.topic === topic);
}
function topicById(id) {
	return TOPICS.find((topic) => topic.id === id);
}
var fieldClass = "w-full rounded-xl border border-line bg-card px-3 text-sm text-ink outline-none focus:border-signal";
var btnPrimary = "inline-flex h-11 items-center justify-center gap-2 rounded-full bg-signal px-4 text-sm font-semibold text-signal-ink focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-signal disabled:opacity-50";
var btnGhost = "inline-flex h-11 items-center justify-center gap-2 rounded-full bg-card px-4 text-sm font-medium text-ink ring-1 ring-line focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-signal disabled:opacity-50";
function Mark({ className = "h-8 w-8" }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("svg", {
		viewBox: "0 0 32 32",
		className,
		"aria-hidden": true,
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("rect", {
				width: "32",
				height: "32",
				rx: "9",
				fill: "var(--color-signal)"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("circle", {
				cx: "16",
				cy: "16",
				r: "7.2",
				fill: "none",
				stroke: "var(--color-signal-ink)",
				strokeWidth: "1.7"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("circle", {
				cx: "16",
				cy: "16",
				r: "3",
				fill: "none",
				stroke: "var(--color-brass-soft)",
				strokeWidth: "1.7"
			})
		]
	});
}
function Wordmark() {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
		className: "flex items-center gap-2.5",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Mark, {}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
			className: "leading-none",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
				className: "block font-serif text-lg text-rail-fg",
				children: "RotationCall"
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
				className: "mt-0.5 block text-xs tracking-widest text-rail-muted",
				children: "DESK"
			})]
		})]
	});
}
function PageHeader({ eyebrow, title, lede }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("header", {
		className: "mb-6",
		children: [
			eyebrow ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "text-xs font-semibold uppercase tracking-widest text-signal",
				children: eyebrow
			}) : null,
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
				className: "mt-1 text-3xl text-ink sm:text-4xl",
				children: title
			}),
			lede ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "mt-2 max-w-2xl text-sm leading-relaxed text-muted sm:text-base",
				children: lede
			}) : null
		]
	});
}
function ProBadge() {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
		className: "inline-flex items-center rounded-full bg-brass-soft px-2 py-0.5 text-xs font-semibold tracking-widest text-brass",
		children: "Pro"
	});
}
function ModeBadge({ label }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
		className: "inline-flex items-center rounded-full bg-signal-soft px-2.5 py-1 text-xs font-semibold tracking-widest text-signal",
		children: label
	});
}
function Panel({ children, className = "" }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
		className: `rounded-card bg-card p-4 ring-1 ring-line sm:p-5 ${className}`,
		children
	});
}
var KEY = "rotationcall.v2";
var defaults = {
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
			amount: -.009,
			label: "Today · 2:14 PM",
			report: null
		},
		{
			id: "seed-2",
			kind: "sms",
			title: "+1 312 555 0173",
			detail: "1 segment · Relay East",
			amount: -.008,
			label: "Today · 1:02 PM",
			report: null
		},
		{
			id: "seed-3",
			kind: "topup",
			title: "Balance added",
			detail: "USDT · demo settlement",
			amount: 25,
			label: "Yesterday · 6:40 PM",
			report: null
		}
	],
	apiKeys: [],
	dids: ["14045550110", "12125550144"],
	ivr: {
		greeting: "Thanks for calling RotationCall. Choose an option.",
		options: [
			{
				digit: "1",
				label: "Talk to the desk",
				action: "Queue"
			},
			{
				digit: "2",
				label: "Leave a message",
				action: "Voicemail"
			},
			{
				digit: "3",
				label: "Hear this again",
				action: "Repeat"
			}
		]
	},
	tickets: []
};
function uid() {
	return `${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 7)}`;
}
function stamp() {
	return format(/* @__PURE__ */ new Date(), "MMM d, h:mm a");
}
function round4(n) {
	return Math.round(n * 1e4) / 1e4;
}
function presentFrom(s) {
	if (s.callerMode === "fixed") {
		const from = digitsOnly(s.fixedNumber);
		if (from.length < 8) return {
			ok: false,
			error: "Save a fixed caller ID first."
		};
		return {
			ok: true,
			from,
			badge: "FIXED",
			lastPresented: from,
			poolIndex: s.poolIndex
		};
	}
	if (s.callerMode === "rotate") {
		const from = BANK[Math.floor(Math.random() * BANK.length)] ?? BANK[0];
		if (!from) return {
			ok: false,
			error: "The relay bank is empty."
		};
		return {
			ok: true,
			from,
			badge: "ROTATE",
			lastPresented: from,
			poolIndex: s.poolIndex
		};
	}
	const lines = poolLines(s.poolText);
	if (!lines.length) return {
		ok: false,
		error: "Add at least one number to your pool."
	};
	const index = s.poolIndex % lines.length;
	const from = lines[index] ?? lines[0];
	if (!from) return {
		ok: false,
		error: "Add at least one number to your pool."
	};
	return {
		ok: true,
		from,
		badge: "POOL",
		lastPresented: from,
		poolIndex: (index + 1) % lines.length
	};
}
function sanitize(raw) {
	if (!raw || typeof raw !== "object") return defaults;
	const parsed = raw;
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
		ivr: parsed.ivr?.greeting && Array.isArray(parsed.ivr.options) ? parsed.ivr : defaults.ivr
	};
}
var RotationContext = (0, import_react.createContext)(null);
function RotationProvider({ children }) {
	const [state, setState] = (0, import_react.useState)(defaults);
	const [booted, setBooted] = (0, import_react.useState)(false);
	const [toast, setToast] = (0, import_react.useState)(null);
	const [pendingGuide, setPendingGuide] = (0, import_react.useState)(null);
	const [helpTopic, setHelpTopic] = (0, import_react.useState)("Calls");
	const stateRef = (0, import_react.useRef)(state);
	stateRef.current = state;
	(0, import_react.useEffect)(() => {
		try {
			const raw = localStorage.getItem(KEY);
			if (raw) setState(sanitize(JSON.parse(raw)));
		} catch {}
		setBooted(true);
	}, []);
	(0, import_react.useEffect)(() => {
		if (!booted) return;
		localStorage.setItem(KEY, JSON.stringify(state));
	}, [state, booted]);
	const flash = (message) => setToast(message);
	const value = {
		state,
		toast,
		pendingGuide,
		helpTopic,
		clearToast: () => setToast(null),
		clearPendingGuide: () => setPendingGuide(null),
		flash,
		goto: (page) => setState((s) => ({
			...s,
			page
		})),
		openGuide: (id) => {
			setPendingGuide(id);
			setState((s) => ({
				...s,
				page: "knowledge"
			}));
		},
		setHelpTopic,
		activate: () => {
			setState((s) => ({
				...s,
				subscribed: true
			}));
			flash("Access plan is on. Calls, SMS, and usage are unlocked.");
		},
		deactivate: () => {
			setState((s) => ({
				...s,
				subscribed: false
			}));
			flash("Access plan is off. The gate is back.");
		},
		setPro: (pro) => {
			setState((s) => {
				const blocked = s.page === "numbers" || s.page === "ivr" || s.page === "api";
				return {
					...s,
					pro,
					page: !pro && blocked ? "home" : s.page
				};
			});
			flash(pro ? "Professional tools are on." : "Switched to Basic.");
		},
		setCountry: (id) => setState((s) => ({
			...s,
			country: id
		})),
		setCallerMode: (mode) => setState((s) => ({
			...s,
			callerMode: mode
		})),
		saveFixed: (raw) => {
			const n = digitsOnly(raw);
			if (n.length < 8 || n.length > 32) {
				flash("Use 8 to 32 digits, with the country code.");
				return;
			}
			setState((s) => ({
				...s,
				fixedNumber: n,
				callerMode: "fixed",
				lastPresented: n
			}));
			flash("Caller ID saved.");
		},
		savePool: (text) => {
			const lines = poolLines(text);
			if (!lines.length) {
				flash("Paste at least one number, digits only.");
				return;
			}
			setState((s) => ({
				...s,
				poolText: lines.join("\n"),
				callerMode: "pool",
				poolIndex: 0
			}));
			flash(`Pool saved · ${lines.length} ${lines.length === 1 ? "number" : "numbers"}.`);
		},
		clearCaller: () => {
			setState((s) => ({
				...s,
				callerMode: "fixed",
				fixedNumber: "",
				lastPresented: ""
			}));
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
			const item = {
				id: uid(),
				kind: "call",
				title: pretty(to),
				detail: `From ${pretty(presented.from)} · ${route.name} · ${presented.badge}`,
				amount: -route.rate,
				label: stamp(),
				report: null
			};
			setState({
				...s,
				lastPresented: presented.lastPresented,
				poolIndex: presented.poolIndex,
				credit: round4(s.credit - route.rate),
				history: [item, ...s.history].slice(0, 60)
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
			const item = {
				id: uid(),
				kind: "sms",
				title: pretty(to),
				detail: `${meta.segments} segment${meta.segments === 1 ? "" : "s"}${meta.unicode ? " · Unicode" : ""} · ${route.name}`,
				amount: -cost,
				label: stamp(),
				report: null
			};
			setState({
				...s,
				credit: round4(s.credit - cost),
				history: [item, ...s.history].slice(0, 60)
			});
			flash(`Message sent · ${moneyText(-cost)}`);
		},
		addMoney: (amount, method) => {
			const s = stateRef.current;
			const item = {
				id: uid(),
				kind: "topup",
				title: "Balance added",
				detail: `${method} · demo settlement`,
				amount,
				label: stamp(),
				report: null
			};
			setState({
				...s,
				credit: round4(s.credit + amount),
				history: [item, ...s.history].slice(0, 60)
			});
			flash(`Added ${moneyText(amount)} · nothing was charged.`);
		},
		setRoute: (id) => {
			const route = routeById(id);
			setState((s) => ({
				...s,
				routeId: route.id
			}));
			flash(`${route.name} is the active route · ${route.latency} ms.`);
		},
		newPin: () => {
			const pin = String(Math.floor(1e5 + Math.random() * 9e5));
			setState((s) => ({
				...s,
				pin
			}));
			flash("New support PIN saved on this browser.");
		},
		setTwoFa: (on) => {
			setState((s) => ({
				...s,
				twoFa: on
			}));
			flash(on ? "Two-factor authentication is on for this browser." : "Two-factor authentication is off.");
		},
		setDisplayName: (name) => setState((s) => ({
			...s,
			displayName: name
		})),
		setOrg: (org) => setState((s) => ({
			...s,
			org
		})),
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
			setState((s) => ({
				...s,
				dids: [...s.dids, n]
			}));
			flash("Number added.");
		},
		removeDid: (n) => setState((s) => ({
			...s,
			dids: s.dids.filter((item) => item !== n)
		})),
		addDidToPool: (n) => {
			const lines = poolLines(stateRef.current.poolText);
			if (!lines.includes(n)) lines.push(n);
			setState((s) => ({
				...s,
				poolText: lines.join("\n"),
				callerMode: "pool",
				poolIndex: 0
			}));
			flash("Added to your pool. The dialer badge is POOL.");
		},
		createKey: (label) => {
			const secret = `rc_live_${Math.random().toString(36).slice(2, 10)}${Math.random().toString(36).slice(2, 8)}`;
			const key = {
				id: uid(),
				label: label.trim() || "Desk key",
				secret,
				created: stamp()
			};
			setState((s) => ({
				...s,
				apiKeys: [key, ...s.apiKeys]
			}));
			flash("API key created. It stays in this browser.");
		},
		revokeKey: (id) => {
			setState((s) => ({
				...s,
				apiKeys: s.apiKeys.filter((key) => key.id !== id)
			}));
			flash("Key revoked.");
		},
		addTicket: (topic, message) => {
			if (message.trim().length < 8) {
				flash("Add a few more words so the desk can help.");
				return false;
			}
			const ticket = {
				id: uid(),
				topic,
				message: message.trim(),
				label: stamp()
			};
			setState((s) => ({
				...s,
				tickets: [ticket, ...s.tickets]
			}));
			flash("Ticket open. This demo keeps it on this device.");
			return true;
		},
		reportActivity: (id, reason) => {
			setState((s) => ({
				...s,
				history: s.history.map((item) => item.id === id ? {
					...item,
					report: reason
				} : item)
			}));
			flash(`Reported · ${reason}.`);
		},
		setIvr: (ivr) => setState((s) => ({
			...s,
			ivr
		})),
		copyText: async (value) => {
			try {
				await navigator.clipboard.writeText(value);
				flash("Copied.");
			} catch {
				flash("Copy failed. Select the value and copy it manually.");
			}
		}
	};
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(RotationContext.Provider, {
		value,
		children
	});
}
function useRotation() {
	const ctx = (0, import_react.useContext)(RotationContext);
	if (!ctx) throw new Error("RotationCall is outside its provider");
	return ctx;
}
function callingFrom(s) {
	if (s.callerMode === "rotate") return s.lastPresented ? pretty(s.lastPresented) : "Rotates each call";
	if (s.callerMode === "pool") {
		const lines = poolLines(s.poolText);
		if (!lines.length) return "Pool empty";
		return pretty(lines[s.poolIndex % lines.length] ?? "");
	}
	return digitsOnly(s.fixedNumber).length >= 8 ? pretty(s.fixedNumber) : "Not set";
}
function modeBadge(s) {
	return badgeFor(s.callerMode, s.fixedNumber);
}
function HomePage() {
	const desk = useRotation();
	const { state } = desk;
	const route = routeById(state.routeId);
	const calls = state.history.filter((item) => item.kind === "call").length;
	const sms = state.history.filter((item) => item.kind === "sms").length;
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(PageHeader, {
			eyebrow: state.org,
			title: state.displayName,
			lede: "Caller ID, balance, and the last few events on this desk."
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "grid gap-3 sm:grid-cols-3",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Panel, { children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "text-xs tracking-widest text-muted",
						children: "BALANCE"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "mt-2 font-serif text-3xl tabular-nums",
						children: balanceText(state.credit)
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						type: "button",
						className: `${btnGhost} mt-3`,
						onClick: () => desk.goto("money"),
						children: "Add money"
					})
				] }),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Panel, { children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "text-xs tracking-widest text-muted",
						children: "CALLER ID"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "mt-2",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ModeBadge, { label: modeBadge(state) })
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "mt-2 text-sm",
						children: callingFrom(state)
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						type: "button",
						className: `${btnGhost} mt-3`,
						onClick: () => desk.goto("calls"),
						children: "Open dialer"
					})
				] }),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Panel, { children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "text-xs tracking-widest text-muted",
						children: "ROUTE"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "mt-2 font-serif text-3xl",
						children: route.name.replace("Relay ", "")
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
						className: "mt-2 text-sm text-muted",
						children: [
							calls,
							" calls · ",
							sms,
							" SMS in history"
						]
					})
				] })
			]
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			className: "mt-4",
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Recent, {})
		})
	] });
}
function Recent() {
	const desk = useRotation();
	const rows = desk.state.history.slice(0, 4);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Panel, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "flex items-center justify-between",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
			className: "text-2xl",
			children: "Recent"
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
			type: "button",
			className: "text-sm font-medium text-signal",
			onClick: () => desk.goto("history"),
			children: "All history"
		})]
	}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
		className: "mt-3 divide-y divide-line",
		children: rows.map((item) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
			className: "flex items-start justify-between gap-3 py-3 text-sm",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
				className: "block font-medium",
				children: item.title
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
				className: "text-muted",
				children: item.detail
			})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
				className: "shrink-0 tabular-nums text-muted",
				children: moneyText(item.amount)
			})]
		}, item.id))
	})] });
}
function MoneyPage() {
	const desk = useRotation();
	const [amount, setAmount] = (0, import_react.useState)(25);
	const [method, setMethod] = (0, import_react.useState)("USDT");
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(PageHeader, {
		eyebrow: "Billing",
		title: "Add money",
		lede: "Simulated balance for this preview. Confirming a top-up does not charge a wallet or a card."
	}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Panel, { children: [
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
			className: "text-sm text-muted",
			children: "Current balance"
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
			className: "mt-1 font-serif text-4xl tabular-nums",
			children: balanceText(desk.state.credit)
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
			className: "mt-4 text-sm font-medium",
			children: "Amount"
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			className: "mt-2 flex flex-wrap gap-2",
			children: [
				10,
				25,
				50,
				100
			].map((value) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
				type: "button",
				"aria-pressed": amount === value,
				onClick: () => setAmount(value),
				className: amount === value ? btnPrimary : btnGhost,
				children: ["$", value]
			}, value))
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
			className: "mt-4 text-sm font-medium",
			children: "Settlement label"
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			className: "mt-2 flex flex-wrap gap-2",
			children: [
				"USDT",
				"TON",
				"BTC"
			].map((value) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
				type: "button",
				"aria-pressed": method === value,
				onClick: () => setMethod(value),
				className: method === value ? btnPrimary : btnGhost,
				children: value
			}, value))
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
			type: "button",
			className: `${btnPrimary} mt-5`,
			onClick: () => desk.addMoney(amount, method),
			children: "Confirm top-up"
		})
	] })] });
}
function HistoryPage() {
	const desk = useRotation();
	const [filter, setFilter] = (0, import_react.useState)("all");
	const rows = desk.state.history.filter((item) => filter === "all" || item.kind === filter);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(PageHeader, {
			eyebrow: "Account",
			title: "History",
			lede: "Calls keep the caller ID that was presented."
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			className: "mb-4 flex flex-wrap gap-2",
			children: [
				["all", "All"],
				["call", "Calls"],
				["sms", "SMS"],
				["topup", "Top-ups"]
			].map(([id, label]) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
				type: "button",
				"aria-pressed": filter === id,
				onClick: () => setFilter(id),
				className: filter === id ? btnPrimary : btnGhost,
				children: label
			}, id))
		}),
		rows.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Panel, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
			className: "text-sm text-muted",
			children: "Nothing in this filter yet."
		}) }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
			className: "space-y-3",
			children: rows.map((item) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Panel, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex flex-wrap items-start justify-between gap-3",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "text-xs tracking-widest text-muted",
						children: item.kind.toUpperCase()
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
						className: "mt-1 text-2xl",
						children: item.title
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "mt-1 text-sm text-muted",
						children: item.detail
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "mt-1 text-xs text-muted",
						children: item.label
					})
				] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "font-medium tabular-nums",
					children: moneyText(item.amount)
				})]
			}), item.kind === "call" ? item.report ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
				className: "mt-3 text-sm text-brass",
				children: ["Reported · ", item.report]
			}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
				type: "button",
				className: `${btnGhost} mt-3`,
				onClick: () => desk.reportActivity(item.id, "Wrong caller ID"),
				children: "Wrong caller ID"
			}) : null] }) }, item.id))
		})
	] });
}
function PlanPage() {
	const desk = useRotation();
	const { state } = desk;
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(PageHeader, {
		eyebrow: "Account",
		title: "My plan",
		lede: "Access unlocks calls, SMS, and usage. Professional unlocks numbers, IVR Studio, and API keys. Neither bills this preview."
	}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "grid gap-3 lg:grid-cols-2",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Panel, { children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "text-xs tracking-widest text-muted",
				children: "ACCESS"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
				className: "mt-2 text-3xl",
				children: state.subscribed ? "Active" : "Required"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "mt-2 text-sm text-muted",
				children: "$29 a month on a live account. Here it is a switch."
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
				type: "button",
				className: `${state.subscribed ? btnGhost : btnPrimary} mt-4`,
				onClick: () => state.subscribed ? desk.deactivate() : desk.activate(),
				children: state.subscribed ? "Turn off access" : "Activate access plan"
			})
		] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Panel, { children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "text-xs tracking-widest text-muted",
				children: "EDITION"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
				className: "mt-2 text-3xl",
				children: state.pro ? "Professional" : "Basic"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "mt-2 text-sm text-muted",
				children: state.pro ? "Numbers, IVR Studio, and API keys are in the menu." : "Rotation strategies beyond a single number live in Professional."
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
				type: "button",
				className: `${btnPrimary} mt-4`,
				onClick: () => desk.setPro(!state.pro),
				children: state.pro ? "Switch to Basic" : "Switch to Professional"
			})
		] })]
	})] });
}
function HelpPage() {
	const desk = useRotation();
	const [topic, setTopic] = (0, import_react.useState)(desk.helpTopic);
	const [message, setMessage] = (0, import_react.useState)("");
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(PageHeader, {
		eyebrow: "Support",
		title: "Help",
		lede: `Call ${SUPPORT_NUMBER} and read PIN ${desk.state.pin}. Or leave a ticket here. It stays on this device.`
	}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "grid gap-4 lg:grid-cols-[minmax(0,1fr)_18rem]",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Panel, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("form", {
			onSubmit: (event) => {
				event.preventDefault();
				if (desk.addTicket(topic, message)) setMessage("");
			},
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
					className: "text-sm font-medium",
					htmlFor: "topic",
					children: "Topic"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("select", {
					id: "topic",
					value: topic,
					onChange: (event) => setTopic(event.target.value),
					className: `${fieldClass} mt-2 h-11`,
					children: [
						"Calls",
						"SMS",
						"Caller ID",
						"Billing",
						"Access",
						"Telegram desk"
					].map((item) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", { children: item }, item))
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
					className: "mt-4 block text-sm font-medium",
					htmlFor: "ticket",
					children: "What happened"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("textarea", {
					id: "ticket",
					value: message,
					onChange: (event) => setMessage(event.target.value),
					rows: 5,
					className: `${fieldClass} mt-2 py-3`
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
					type: "submit",
					className: `${btnPrimary} mt-4`,
					children: "Open ticket"
				})
			]
		}) }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Panel, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
			className: "text-xl",
			children: "Open tickets"
		}), desk.state.tickets.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
			className: "mt-2 text-sm text-muted",
			children: "None yet."
		}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
			className: "mt-3 space-y-3",
			children: desk.state.tickets.map((ticket) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
				className: "text-sm",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "font-medium",
						children: ticket.topic
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "text-muted",
						children: ticket.message
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "text-xs text-muted",
						children: ticket.label
					})
				]
			}, ticket.id))
		})] })]
	})] });
}
function ProfilePage() {
	const desk = useRotation();
	const { state } = desk;
	const [reveal, setReveal] = (0, import_react.useState)(false);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(PageHeader, {
		eyebrow: "Account",
		title: "Profile",
		lede: "The name on the desk, the support PIN, and the session in this browser."
	}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "grid gap-4 lg:grid-cols-2",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Panel, { children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
					className: "text-sm font-medium",
					htmlFor: "name",
					children: "Desk name"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
					id: "name",
					value: state.displayName,
					onChange: (event) => desk.setDisplayName(event.target.value),
					className: `${fieldClass} mt-2 h-11`
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
					className: "mt-4 block text-sm font-medium",
					htmlFor: "org",
					children: "Organization"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
					id: "org",
					value: state.org,
					onChange: (event) => desk.setOrg(event.target.value),
					className: `${fieldClass} mt-2 h-11`
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "mt-5 flex items-center justify-between gap-3",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "text-sm font-medium",
						children: "Two-factor authentication"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "text-sm text-muted",
						children: state.twoFa ? "On for this browser" : "Off"
					})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						type: "button",
						role: "switch",
						"aria-checked": state.twoFa,
						onClick: () => desk.setTwoFa(!state.twoFa),
						className: `relative h-8 w-14 rounded-full ${state.twoFa ? "bg-signal" : "bg-line"}`,
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: `absolute top-1 h-6 w-6 rounded-full bg-card ${state.twoFa ? "left-7" : "left-1"}` })
					})]
				})
			] }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Panel, {
				className: "bg-ink text-rail-fg ring-0",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "text-xs tracking-widest text-rail-muted",
						children: "SUPPORT PIN"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "mt-2 font-serif text-4xl tracking-widest text-rail-fg",
						children: state.pin
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
						className: "mt-2 text-sm text-rail-muted",
						children: [
							"Not your password. Read it to ",
							SUPPORT_NUMBER,
							"."
						]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						type: "button",
						className: `${btnPrimary} mt-4`,
						onClick: () => desk.newPin(),
						children: "New PIN"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "mt-5 border-t border-rail-line pt-4 text-sm",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "font-medium text-rail-fg",
							children: "This browser"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "text-rail-muted",
							children: "Active session · preview only"
						})]
					})
				]
			}),
			state.pro ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Panel, { children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
					className: "text-2xl",
					children: "SIP login"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "mt-1 text-sm text-muted",
					children: "Preview values. The host will not register on the public internet."
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("dl", {
					className: "mt-4 space-y-2 text-sm",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Line, {
							k: "Server",
							v: SIP.server
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Line, {
							k: "Extension",
							v: SIP.extension
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Line, {
							k: "Username",
							v: SIP.username
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Line, {
							k: "Password",
							v: reveal ? SIP.password : "••••••••••••"
						})
					]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
					type: "button",
					className: `${btnGhost} mt-4`,
					onClick: () => setReveal((value) => !value),
					children: reveal ? "Hide password" : "Reveal password"
				})
			] }) : null,
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Panel, { children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
					className: "text-2xl",
					children: "Presented number"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
					className: "mt-2 text-sm text-muted",
					children: [
						modeBadge(state),
						" · ",
						callingFrom(state)
					]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
					className: "mt-2 text-sm text-muted",
					children: ["Owned lines: ", state.dids.map((did) => pretty(did)).join(", ") || "None"]
				})
			] })
		]
	})] });
}
function Line({ k, v }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "flex items-center justify-between gap-3",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("dt", {
			className: "text-muted",
			children: k
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("dd", {
			className: "font-medium",
			children: v
		})]
	});
}
function KnowledgePage() {
	const desk = useRotation();
	const [query, setQuery] = (0, import_react.useState)("");
	const [topicId, setTopicId] = (0, import_react.useState)(null);
	const [articleId, setArticleId] = (0, import_react.useState)(null);
	const [lower, setLower] = (0, import_react.useState)(null);
	(0, import_react.useEffect)(() => {
		if (!desk.pendingGuide) return;
		const guide = GUIDES.find((item) => item.id === desk.pendingGuide);
		if (guide) {
			setArticleId(guide.id);
			setTopicId(guide.topic);
			setLower(null);
		}
		desk.clearPendingGuide();
	}, [desk.pendingGuide, desk]);
	const article = GUIDES.find((item) => item.id === articleId) ?? null;
	const topic = topicId ? topicById(topicId) : void 0;
	const openGuide = (guide) => {
		setArticleId(guide.id);
		setTopicId(guide.topic);
		setLower(null);
	};
	const onSearch = (event) => {
		event.preventDefault();
		const needle = query.trim().toLowerCase();
		if (!needle) return;
		const guide = GUIDES.find((item) => item.title.toLowerCase().includes(needle) || item.summary.toLowerCase().includes(needle) || topicById(item.topic)?.title.toLowerCase().includes(needle));
		if (guide) openGuide(guide);
		else desk.flash("No guide matched that search.");
	};
	if (article && topic) return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArticleView, {
		guide: article,
		topicTitle: topic.title,
		onBack: () => setArticleId(null)
	});
	if (topic) {
		const guides = guidesFor(topic.id);
		return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
				type: "button",
				className: "mb-4 inline-flex items-center gap-1 text-sm font-medium text-signal",
				onClick: () => setTopicId(null),
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChevronLeft, { className: "h-4 w-4" }), "All topics"]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(PageHeader, {
				eyebrow: "Knowledge base",
				title: topic.title,
				lede: topic.blurb
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
				className: "mb-4 text-sm text-muted",
				children: [
					guides.length,
					" ",
					guides.length === 1 ? "guide" : "guides"
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "overflow-hidden rounded-card bg-card ring-1 ring-line",
				children: guides.map((guide) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
					type: "button",
					onClick: () => openGuide(guide),
					className: "flex w-full items-center gap-3 border-b border-line px-4 py-4 text-left last:border-b-0",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
						className: "min-w-0 flex-1",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
							className: "flex flex-wrap items-center gap-2",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "font-medium",
								children: guide.title
							}), guide.pro ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ProBadge, {}) : null]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "mt-1 block text-sm text-muted",
							children: guide.summary
						})]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChevronRight, { className: "h-4 w-4 shrink-0 text-muted" })]
				}, guide.id))
			})
		] });
	}
	const popular = GUIDES.filter((guide) => guide.popular);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(PageHeader, {
			eyebrow: "Knowledge base",
			title: "How can we help?",
			lede: "Step-by-step guides for caller ID, pools, the dialer, billing, and the desk login."
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("form", {
			onSubmit: onSearch,
			className: "mb-3",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
				className: "sr-only",
				htmlFor: "guide-search",
				children: "Search guides"
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
				id: "guide-search",
				value: query,
				onChange: (event) => setQuery(event.target.value),
				placeholder: "Search guides, e.g. pool, SIP, API key, 2FA",
				className: "h-12 w-full rounded-full border border-line bg-card px-5 text-sm outline-none focus:border-signal"
			})]
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
			className: "mb-6 flex flex-wrap items-center gap-x-3 gap-y-2 text-sm text-muted",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Popular:" }), popular.slice(0, 4).map((guide) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
				type: "button",
				className: "font-medium text-signal",
				onClick: () => openGuide(guide),
				children: guide.title
			}, guide.id))]
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Panel, {
			className: "bg-ink text-rail-fg ring-0",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "text-xs font-semibold tracking-widest text-signal-bright",
					children: "PHONE SUPPORT"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
					className: "mt-2 max-w-xl text-sm leading-relaxed text-rail-fg",
					children: [
						"Call us at ",
						SUPPORT_NUMBER,
						". Give your support PIN to the agent so they can help with the account and open a ticket. It is not your password."
					]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "mt-4 text-xs tracking-widest text-rail-muted",
					children: "YOUR SUPPORT PIN"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "mt-1 font-serif text-4xl tracking-widest text-rail-fg",
					children: desk.state.pin
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
					type: "button",
					className: `${btnPrimary} mt-4`,
					onClick: () => desk.newPin(),
					children: "New PIN"
				})
			]
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
			className: "mb-3 mt-8 text-2xl",
			children: "Browse by topic"
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			className: "grid gap-3 md:grid-cols-2 xl:grid-cols-3",
			children: TOPICS.map((item) => {
				const count = guidesFor(item.id).length;
				return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
					type: "button",
					onClick: () => {
						setTopicId(item.id);
						setLower(null);
					},
					className: "rounded-card bg-card p-4 text-left ring-1 ring-line",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "block font-serif text-xl",
							children: item.title
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "mt-2 block text-sm leading-relaxed text-muted",
							children: item.blurb
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
							className: "mt-3 block text-xs font-semibold tracking-widest text-signal",
							children: [
								count,
								" ",
								count === 1 ? "GUIDE" : "GUIDES"
							]
						})
					]
				}, item.id);
			})
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Panel, {
			className: "mt-6",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
					className: "text-2xl",
					children: "Still stuck?"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "mt-2 max-w-xl text-sm text-muted",
					children: "Open a ticket or leave a note for the desk. Telegram in this preview files the same ticket with that topic."
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "mt-4 flex flex-wrap gap-2",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						type: "button",
						className: btnPrimary,
						onClick: () => {
							desk.setHelpTopic("Calls");
							desk.goto("help");
						},
						children: "Contact support"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						type: "button",
						className: btnGhost,
						onClick: () => {
							desk.setHelpTopic("Telegram desk");
							desk.goto("help");
						},
						children: "Telegram"
					})]
				})
			]
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
			className: "mb-3 mt-8 text-2xl",
			children: "Popular guides"
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			className: "grid gap-3 sm:grid-cols-2 lg:grid-cols-3",
			children: popular.map((guide) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
				type: "button",
				onClick: () => openGuide(guide),
				className: "rounded-card bg-card p-4 text-left ring-1 ring-line",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
					className: "flex items-center gap-2",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "font-medium",
						children: guide.title
					}), guide.pro ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ProBadge, {}) : null]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
					className: "mt-2 block text-xs tracking-widest text-muted",
					children: topicById(guide.topic)?.title
				})]
			}, guide.id))
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("footer", {
			className: "mt-10 border-t border-line pt-4",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex flex-wrap gap-x-4 gap-y-2 text-sm",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(FooterButton, {
							current: lower,
							id: "status",
							label: "Status",
							onPick: setLower
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(FooterButton, {
							current: lower,
							id: "faq",
							label: "FAQ",
							onPick: setLower
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(FooterButton, {
							current: lower,
							id: "terms",
							label: "Terms",
							onPick: setLower
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(FooterButton, {
							current: lower,
							id: "privacy",
							label: "Privacy",
							onPick: setLower
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							type: "button",
							className: "text-muted",
							onClick: () => setLower(null),
							children: "Docs"
						})
					]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Lower, { lower }),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "mt-4 text-xs text-muted",
					children: "© 2026 RotationCall"
				})
			]
		})
	] });
}
function FooterButton({ current, id, label, onPick }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
		type: "button",
		className: current === id ? "font-semibold text-signal" : "text-muted",
		onClick: () => onPick(current === id ? null : id),
		children: label
	});
}
function Lower({ lower }) {
	if (!lower) return null;
	if (lower === "status") return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Panel, {
		className: "mt-4",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
			className: "text-xl",
			children: "All relays operational"
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
			className: "mt-3 space-y-2 text-sm",
			children: [
				"Relay East",
				"Relay Central",
				"Relay West",
				"Relay Value"
			].map((name) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
				className: "flex items-center justify-between",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: name }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
					className: "font-medium text-signal",
					children: "Operational"
				})]
			}, name))
		})]
	});
	if (lower === "faq") return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		className: "mt-4 space-y-2",
		children: [
			["Does rotate change the number mid-call?", "No. A call keeps the number chosen when you pressed Call."],
			["Is the pool random?", "No. It walks the list from top to bottom, then starts over."],
			["Will this charge my wallet?", "No. Balance, top-ups, and keys stay in this browser."],
			["Where is the SIP password?", "Profile, after you switch to Professional. The host is .invalid."]
		].map(([q, a]) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("details", {
			className: "rounded-card bg-card px-4 py-3 ring-1 ring-line",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("summary", {
				className: "cursor-pointer text-sm font-medium",
				children: q
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "mt-2 text-sm text-muted",
				children: a
			})]
		}, q))
	});
	if (lower === "terms") return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Panel, {
		className: "mt-4",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
			className: "text-xl",
			children: "Terms"
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
			className: "mt-2 text-sm leading-relaxed text-muted",
			children: "RotationCall in this preview is a demonstration desk. Balances are simulated. Do not place real traffic against the .invalid hosts. Caller ID you present on a live network has to be a number you are allowed to use."
		})]
	});
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Panel, {
		className: "mt-4",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
			className: "text-xl",
			children: "Privacy"
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
			className: "mt-2 text-sm leading-relaxed text-muted",
			children: "The PIN, pool, history, and API keys are stored in this browser only. Clearing site data removes them. The preview does not create an account."
		})]
	});
}
function ArticleView({ guide, topicTitle, onBack }) {
	const desk = useRotation();
	const [reveal, setReveal] = (0, import_react.useState)(false);
	const toc = (0, import_react.useMemo)(() => guide.sections, [guide]);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
		type: "button",
		className: "mb-4 inline-flex items-center gap-1 text-sm font-medium text-signal",
		onClick: onBack,
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChevronLeft, { className: "h-4 w-4" }), topicTitle]
	}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "grid gap-8 lg:grid-cols-[minmax(0,1fr)_14rem]",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("article", { children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
				className: "text-xs font-semibold tracking-widest text-muted",
				children: [
					guide.minutes,
					" MIN READ",
					guide.pro ? " · PROFESSIONAL" : ""
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
				className: "mt-2 text-3xl sm:text-4xl",
				children: guide.title
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "mt-3 text-sm leading-relaxed text-muted",
				children: guide.summary
			}),
			guide.pro ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "mt-4 flex flex-wrap items-center gap-3",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ProBadge, {}), !desk.state.pro ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
					type: "button",
					className: btnGhost,
					onClick: () => desk.setPro(true),
					children: "Switch to Professional"
				}) : null]
			}) : null,
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "mt-6 space-y-6",
				children: toc.map((section) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
					id: section.id,
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
						className: "text-2xl",
						children: section.heading
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "mt-2 space-y-2",
						children: section.paragraphs.map((paragraph) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "text-sm leading-relaxed text-ink",
							children: paragraph
						}, paragraph))
					})]
				}, section.id))
			}),
			guide.id === "sip-login" ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Panel, {
				className: "mt-6",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
						className: "text-xl",
						children: "This preview"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("dl", {
						className: "mt-3 space-y-2 text-sm",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Cred, {
								k: "Server",
								v: SIP.server
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Cred, {
								k: "Extension",
								v: SIP.extension
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Cred, {
								k: "Username",
								v: SIP.username
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Cred, {
								k: "Password",
								v: reveal ? SIP.password : "••••••••••••"
							})
						]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						type: "button",
						className: `${btnGhost} mt-3`,
						onClick: () => setReveal((value) => !value),
						children: reveal ? "Hide password" : "Reveal password"
					})
				]
			}) : null,
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "mt-6 flex flex-wrap gap-2",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
					type: "button",
					className: btnPrimary,
					onClick: () => desk.goto("calls"),
					children: "Open the dialer"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
					type: "button",
					className: btnGhost,
					onClick: onBack,
					children: "Back"
				})]
			})
		] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("aside", {
			className: "lg:pt-16",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "text-xs font-semibold tracking-widest text-muted",
				children: "ON THIS PAGE"
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
				className: "mt-2 space-y-1",
				children: toc.map((section) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
					href: `#${section.id}`,
					className: "block py-1 text-sm text-muted",
					children: section.heading
				}) }, section.id))
			})]
		})]
	})] });
}
function Cred({ k, v }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "flex items-center justify-between gap-3",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("dt", {
			className: "text-muted",
			children: k
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("dd", {
			className: "font-medium",
			children: v
		})]
	});
}
var KEYS = [
	{
		d: "1",
		sub: ""
	},
	{
		d: "2",
		sub: "ABC"
	},
	{
		d: "3",
		sub: "DEF"
	},
	{
		d: "4",
		sub: "GHI"
	},
	{
		d: "5",
		sub: "JKL"
	},
	{
		d: "6",
		sub: "MNO"
	},
	{
		d: "7",
		sub: "PQRS"
	},
	{
		d: "8",
		sub: "TUV"
	},
	{
		d: "9",
		sub: "WXYZ"
	},
	{
		d: "*",
		sub: ""
	},
	{
		d: "0",
		sub: "+"
	},
	{
		d: "#",
		sub: ""
	}
];
function shownDial(value) {
	if (!value) return "";
	if (/^\d+$/.test(value)) return pretty(value);
	return value;
}
function CallsPage() {
	const desk = useRotation();
	const { state } = desk;
	const [dialed, setDialed] = (0, import_react.useState)("");
	const [draftFixed, setDraftFixed] = (0, import_react.useState)(state.fixedNumber);
	const [draftPool, setDraftPool] = (0, import_react.useState)(state.poolText);
	(0, import_react.useEffect)(() => setDraftFixed(state.fixedNumber), [state.fixedNumber]);
	(0, import_react.useEffect)(() => setDraftPool(state.poolText), [state.poolText]);
	const dialedRef = (0, import_react.useRef)(dialed);
	dialedRef.current = dialed;
	const placeRef = (0, import_react.useRef)(desk.placeCall);
	placeRef.current = desk.placeCall;
	(0, import_react.useEffect)(() => {
		const onKey = (event) => {
			if (state.page !== "calls") return;
			if (event.metaKey || event.ctrlKey || event.altKey) return;
			const target = event.target;
			const tag = target?.tagName;
			if (tag === "INPUT" || tag === "TEXTAREA" || target?.isContentEditable) return;
			if (/^[0-9*#]$/.test(event.key)) {
				event.preventDefault();
				setDialed((current) => (current + event.key).slice(0, 18));
			} else if (event.key === "Backspace") {
				event.preventDefault();
				setDialed((current) => current.slice(0, -1));
			} else if (event.key === "Enter") {
				event.preventDefault();
				placeRef.current(dialedRef.current);
			}
		};
		window.addEventListener("keydown", onKey);
		return () => window.removeEventListener("keydown", onKey);
	}, [state.page]);
	const route = routeById(state.routeId);
	const badge = modeBadge(state);
	const from = callingFrom(state);
	const dirtyFixed = digitsOnly(draftFixed) !== digitsOnly(state.fixedNumber);
	const dirtyPool = poolLines(draftPool).join("\n") !== poolLines(state.poolText).join("\n");
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(PageHeader, {
		eyebrow: "Calls",
		title: "Dialer",
		lede: "The badge on the handset is the caller ID this call will present. Change it beside the phone, then place a couple of calls."
	}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "grid items-start gap-6 lg:grid-cols-[minmax(0,22rem)_minmax(0,1fr)]",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			className: "mx-auto w-full max-w-sm rounded-card bg-ink p-3 text-rail-fg shadow-sm",
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "rounded-3xl bg-card px-4 pb-4 pt-3 text-ink",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex items-center justify-between text-xs text-muted",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Rotation" }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "font-medium text-ink",
								children: "9:41"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "LTE" })
						]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "mt-4 flex items-center justify-between",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
							className: "text-xl",
							children: "Dialer"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ModeBadge, { label: badge })]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						"aria-live": "polite",
						className: `mt-4 min-h-12 font-medium tabular-nums tracking-wide ${dialed ? "text-3xl text-ink" : "text-lg text-muted"}`,
						children: dialed ? shownDial(dialed) : "Enter a number"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("dl", {
						className: "mt-4 grid grid-cols-3 gap-2 border-y border-line py-3 text-xs",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("dt", {
								className: "text-muted",
								children: "Calling from"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("dd", {
								className: "mt-1 font-medium text-ink",
								children: from
							})] }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("dt", {
								className: "text-muted",
								children: "Route"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("dd", {
								className: "mt-1 font-medium text-ink",
								children: route.name.replace("Relay ", "")
							})] }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("dt", {
								className: "text-muted",
								children: "Credit"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("dd", {
								className: "mt-1 font-medium tabular-nums text-ink",
								children: ["$", state.credit.toFixed(2)]
							})] })
						]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "mt-3 grid grid-cols-3 gap-2",
						children: KEYS.map((key) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
							type: "button",
							onClick: () => setDialed((current) => (current + key.d).slice(0, 18)),
							className: "flex h-14 flex-col items-center justify-center rounded-2xl bg-paper text-ink ring-1 ring-line",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "text-xl font-medium leading-none",
								children: key.d
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "mt-1 h-3 text-xs tracking-widest text-muted",
								children: key.sub
							})]
						}, key.d))
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "mt-3 grid grid-cols-3 items-center",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								type: "button",
								"aria-label": "Call",
								onClick: () => desk.placeCall(dialed),
								className: "mx-auto grid h-16 w-16 place-items-center rounded-full bg-signal text-signal-ink",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Phone, {})
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								type: "button",
								"aria-label": "Delete digit",
								onClick: () => setDialed((current) => current.slice(0, -1)),
								className: "mx-auto grid h-12 w-12 place-items-center rounded-full text-muted",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Delete, {})
							})
						]
					}),
					!state.subscribed ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "mt-2 text-center text-xs text-muted",
						children: "Activate the access plan to place the call."
					}) : null,
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "mt-3 grid grid-cols-5 gap-1 border-t border-line pt-3 text-center text-xs",
						children: [
							["home", "Home"],
							["calls", "Dialer"],
							["sms", "SMS"],
							["money", "Billing"],
							["history", "Activity"]
						].map(([id, label]) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							type: "button",
							onClick: () => desk.goto(id),
							className: `min-h-11 rounded-lg ${state.page === id ? "font-semibold text-signal" : "text-muted"}`,
							children: label
						}, id))
					})
				]
			})
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "space-y-4",
			children: [state.pro ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Panel, { children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex items-start justify-between gap-3",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
						className: "text-2xl",
						children: "Caller ID"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "mt-1 text-sm text-muted",
						children: "Pick a mode. The handset badge updates immediately."
					})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ModeBadge, { label: badge })]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "mt-4 space-y-2",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(ModeCard, {
							title: "A fixed number",
							body: "The same digits go out on every call.",
							active: state.callerMode === "fixed",
							onPick: () => desk.setCallerMode("fixed"),
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
								"aria-label": "Fixed caller ID",
								inputMode: "numeric",
								value: draftFixed,
								onChange: (event) => setDraftFixed(digitsOnly(event.target.value)),
								placeholder: "14045550110",
								className: `${fieldClass} h-11 font-medium tabular-nums`
							}), dirtyFixed ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "text-xs text-brass",
								children: "Unsaved number"
							}) : null]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ModeCard, {
							title: "Rotate number",
							body: "A different relay-bank number is used on each call.",
							active: state.callerMode === "rotate",
							onPick: () => desk.setCallerMode("rotate")
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(ModeCard, {
							title: "Rotate from my numbers",
							body: "One number per line. Each call takes the next line.",
							active: state.callerMode === "pool",
							onPick: () => desk.setCallerMode("pool"),
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("textarea", {
								"aria-label": "Number pool",
								value: draftPool,
								onChange: (event) => setDraftPool(event.target.value),
								rows: 5,
								className: `${fieldClass} py-2 font-medium tabular-nums`
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
								className: "text-xs text-muted",
								children: [
									poolLines(draftPool).length,
									" usable ",
									poolLines(draftPool).length === 1 ? "number" : "numbers",
									dirtyPool ? " · unsaved" : ""
								]
							})]
						})
					]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "mt-4 flex flex-wrap gap-2",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							type: "button",
							className: btnPrimary,
							onClick: () => {
								if (state.callerMode === "pool") desk.savePool(draftPool);
								else if (state.callerMode === "fixed") desk.saveFixed(draftFixed);
								else desk.flash("Rotate is on. Each call takes the next relay-bank number.");
							},
							children: "Save caller ID"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							type: "button",
							className: btnGhost,
							onClick: () => desk.clearCaller(),
							children: "Clear caller ID"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							type: "button",
							className: btnGhost,
							onClick: () => desk.openGuide("choose-strategy"),
							children: "Read the guide"
						})
					]
				})
			] }) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Panel, { children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
					className: "text-2xl",
					children: "Number people see"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "mt-1 text-sm text-muted",
					children: "Basic presents one number. Switch to Professional for rotate and pool."
				}),
				state.callerMode !== "fixed" ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
					className: "mt-3 text-sm text-ink",
					children: [
						"The dialer is still set to ",
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "font-semibold",
							children: badgeFor(state.callerMode, state.fixedNumber)
						}),
						". Saving here switches it to a fixed number."
					]
				}) : null,
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
					className: "mt-4 block text-sm font-medium",
					htmlFor: "seen",
					children: "Number people see"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
					id: "seen",
					inputMode: "numeric",
					value: draftFixed,
					onChange: (event) => setDraftFixed(digitsOnly(event.target.value)),
					className: `${fieldClass} mt-2 h-11 tabular-nums`
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "mt-4 flex flex-wrap gap-2",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						type: "button",
						className: btnPrimary,
						onClick: () => desk.saveFixed(draftFixed),
						children: "Save number"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						type: "button",
						className: btnGhost,
						onClick: () => desk.setPro(true),
						children: "Switch to Professional"
					})]
				})
			] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
				className: "text-sm text-muted",
				children: [
					"Active route ",
					route.name,
					" · ",
					moneyText(route.rate).replace("−", ""),
					"/min. Keys 0–9, star, and hash type into the handset when you are not in a field. Enter places the call."
				]
			})]
		})]
	})] });
}
function ModeCard({ title, body, active, onPick, children }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: `rounded-2xl p-3 ring-1 ${active ? "bg-signal-soft ring-signal" : "bg-paper ring-line"}`,
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
			type: "button",
			onClick: onPick,
			"aria-pressed": active,
			className: "w-full text-left",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
				className: "block text-sm font-semibold",
				children: title
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
				className: "mt-0.5 block text-sm text-muted",
				children: body
			})]
		}), children ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			className: "mt-3 space-y-2",
			children
		}) : null]
	});
}
function SmsPage() {
	const desk = useRotation();
	const [to, setTo] = (0, import_react.useState)("14045550190");
	const [body, setBody] = (0, import_react.useState)("");
	const meta = smsMeta(body);
	const route = routeById(desk.state.routeId);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(PageHeader, {
		eyebrow: "Messages",
		title: "SMS",
		lede: "One message, priced by segment. Unicode drops the segment size from 160 to 70."
	}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "grid gap-4 lg:grid-cols-[minmax(0,1fr)_18rem]",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Panel, { children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
				className: "text-sm font-medium",
				htmlFor: "sms-to",
				children: "To"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
				id: "sms-to",
				inputMode: "numeric",
				value: to,
				onChange: (event) => setTo(digitsOnly(event.target.value)),
				className: `${fieldClass} mt-2 h-11 tabular-nums`
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
				className: "mt-4 block text-sm font-medium",
				htmlFor: "sms-body",
				children: "Message"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("textarea", {
				id: "sms-body",
				value: body,
				onChange: (event) => setBody(event.target.value),
				rows: 6,
				className: `${fieldClass} mt-2 py-3`,
				placeholder: "Write the message"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
				type: "button",
				className: `${btnPrimary} mt-4`,
				onClick: () => desk.sendSms(to, body),
				children: "Send SMS"
			})
		] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Panel, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
			className: "text-xl",
			children: "This message"
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("dl", {
			className: "mt-3 space-y-2 text-sm",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Row, {
					k: "Characters",
					v: String(meta.len)
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Row, {
					k: "Encoding",
					v: meta.unicode ? "Unicode · 70" : "GSM · 160"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Row, {
					k: "Segments",
					v: String(meta.segments)
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Row, {
					k: "Route",
					v: route.name
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Row, {
					k: "Price",
					v: meta.segments ? moneyText(meta.price) : "$0.00"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Row, {
					k: "Rate",
					v: `${moneyText(SMS_RATE)} / segment`
				})
			]
		})] })]
	})] });
}
function RoutesPage() {
	const desk = useRotation();
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(PageHeader, {
		eyebrow: "Routes",
		title: "Test routes",
		lede: "Pick the relay for the next call or message. Send test checks the published latency and makes it active."
	}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		className: "grid gap-3",
		children: ROUTES.map((route) => {
			const active = desk.state.routeId === route.id;
			return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Panel, {
				className: active ? "ring-signal" : "",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex flex-wrap items-center justify-between gap-3",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
						className: "text-2xl",
						children: route.name
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
						className: "mt-1 text-sm text-muted",
						children: [
							route.region,
							" · ",
							route.grade,
							" · ",
							route.latency,
							" ms"
						]
					})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
						className: "font-medium tabular-nums",
						children: [
							"$",
							route.rate.toFixed(4),
							"/min"
						]
					})]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "mt-4 flex flex-wrap gap-2",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						type: "button",
						className: active ? btnPrimary : btnGhost,
						onClick: () => desk.setRoute(route.id),
						children: active ? "Active route" : "Use this route"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						type: "button",
						className: btnGhost,
						onClick: () => desk.setRoute(route.id),
						children: "Send test"
					})]
				})]
			}, route.id);
		})
	})] });
}
function ChecksPage() {
	const desk = useRotation();
	const [raw, setRaw] = (0, import_react.useState)("14045550190");
	const result = inspectNumber(raw);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(PageHeader, {
		eyebrow: "Beta",
		title: "Number checks",
		lede: "See how a number will be stored, and whether it can be presented as caller ID."
	}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Panel, { children: [
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
			className: "text-sm font-medium",
			htmlFor: "check",
			children: "Number"
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
			id: "check",
			value: raw,
			onChange: (event) => setRaw(event.target.value),
			className: `${fieldClass} mt-2 h-11 tabular-nums`
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
			className: "mt-5 text-2xl",
			children: result.headline
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
			className: "mt-1 text-sm text-muted",
			children: result.note
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("dl", {
			className: "mt-4 grid gap-3 sm:grid-cols-2",
			children: result.lines.map((line) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "rounded-2xl bg-paper px-3 py-3",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("dt", {
					className: "text-xs text-muted",
					children: line.k
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("dd", {
					className: "mt-1 text-sm font-medium",
					children: line.v
				})]
			}, line.k))
		}),
		result.ok ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
			type: "button",
			className: `${btnPrimary} mt-4`,
			onClick: () => {
				desk.saveFixed(raw);
				desk.goto("calls");
			},
			children: "Use as fixed caller ID"
		}) : null
	] })] });
}
function NumbersPage() {
	const desk = useRotation();
	const [raw, setRaw] = (0, import_react.useState)("");
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(PageHeader, {
		eyebrow: "Professional",
		title: "Numbers",
		lede: "Numbers on this desk. Push any of them into the caller-ID pool."
	}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Panel, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("form", {
		className: "flex flex-col gap-2 sm:flex-row",
		onSubmit: (event) => {
			event.preventDefault();
			desk.addDid(raw);
			setRaw("");
		},
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
			"aria-label": "Add a number",
			value: raw,
			onChange: (event) => setRaw(digitsOnly(event.target.value)),
			placeholder: "14045550110",
			className: `${fieldClass} h-11 tabular-nums`
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
			type: "submit",
			className: btnPrimary,
			children: "Add number"
		})]
	}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
		className: "mt-4 divide-y divide-line",
		children: desk.state.dids.map((did) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
			className: "flex flex-wrap items-center justify-between gap-2 py-3",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
				className: "font-medium tabular-nums",
				children: pretty(did)
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
				className: "flex gap-2",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
					type: "button",
					className: btnGhost,
					onClick: () => desk.addDidToPool(did),
					children: "Add to pool"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
					type: "button",
					className: btnGhost,
					onClick: () => desk.removeDid(did),
					children: "Remove"
				})]
			})]
		}, did))
	})] })] });
}
function IvrPage() {
	const desk = useRotation();
	const ivr = desk.state.ivr;
	const update = (next) => desk.setIvr(next);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(PageHeader, {
		eyebrow: "Professional",
		title: "IVR Studio",
		lede: "A three-key greeting. Edits stay on this device and show in the preview handset."
	}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "grid gap-4 lg:grid-cols-2",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Panel, { children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
				className: "text-sm font-medium",
				htmlFor: "greet",
				children: "Greeting"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("textarea", {
				id: "greet",
				rows: 3,
				value: ivr.greeting,
				onChange: (event) => update({
					...ivr,
					greeting: event.target.value
				}),
				className: `${fieldClass} mt-2 py-3`
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
				className: "mt-4 space-y-3",
				children: ivr.options.map((option, index) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
					className: "grid gap-2 sm:grid-cols-[4rem_minmax(0,1fr)_9rem]",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
							"aria-label": `Digit ${index + 1}`,
							value: option.digit,
							onChange: (event) => {
								const options = ivr.options.map((item, itemIndex) => itemIndex === index ? {
									...item,
									digit: digitsOnly(event.target.value, 2)
								} : item);
								update({
									...ivr,
									options
								});
							},
							className: `${fieldClass} h-11 text-center tabular-nums`
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
							"aria-label": `Label ${index + 1}`,
							value: option.label,
							onChange: (event) => {
								const options = ivr.options.map((item, itemIndex) => itemIndex === index ? {
									...item,
									label: event.target.value
								} : item);
								update({
									...ivr,
									options
								});
							},
							className: `${fieldClass} h-11`
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("select", {
							"aria-label": `Action ${index + 1}`,
							value: option.action,
							onChange: (event) => {
								const options = ivr.options.map((item, itemIndex) => itemIndex === index ? {
									...item,
									action: event.target.value
								} : item);
								update({
									...ivr,
									options
								});
							},
							className: `${fieldClass} h-11`,
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", { children: "Queue" }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", { children: "Voicemail" }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", { children: "Repeat" })
							]
						})
					]
				}, option.digit))
			})
		] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Panel, {
			className: "bg-ink text-rail-fg ring-0",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "text-xs tracking-widest text-rail-muted",
					children: "PREVIEW"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
					className: "mt-2 text-2xl text-rail-fg",
					children: "Incoming menu"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "mt-3 text-sm leading-relaxed text-rail-fg",
					children: ivr.greeting
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
					className: "mt-4 space-y-2",
					children: ivr.options.map((option) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
						className: "flex items-center justify-between rounded-2xl bg-rail-line px-3 py-3 text-sm",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [
							"Press ",
							option.digit,
							" · ",
							option.label
						] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "text-signal-bright",
							children: option.action
						})]
					}, option.digit))
				})
			]
		})]
	})] });
}
function ApiPage() {
	const desk = useRotation();
	const [label, setLabel] = (0, import_react.useState)("Desk key");
	const [to, setTo] = (0, import_react.useState)("14045550190");
	const mode = desk.state.callerMode;
	const sample = `curl -X POST https://api.rotationcall.invalid/v1/calls \\
  -H "Authorization: Bearer ${desk.state.apiKeys[0]?.secret ?? "rc_live_your_key"}" \\
  -d '{"to":"${digitsOnly(to)}","caller_id":"${mode}"}'`;
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(PageHeader, {
		eyebrow: "Professional",
		title: "API keys",
		lede: "Keys in this preview never leave the browser. The sample host is .invalid on purpose."
	}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "grid gap-4 lg:grid-cols-2",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Panel, { children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex items-center gap-2",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
					className: "text-2xl",
					children: "Keys"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ProBadge, {})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("form", {
				className: "mt-4 flex flex-col gap-2 sm:flex-row",
				onSubmit: (event) => {
					event.preventDefault();
					desk.createKey(label);
				},
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
					"aria-label": "Key label",
					value: label,
					onChange: (event) => setLabel(event.target.value),
					className: `${fieldClass} h-11`
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
					type: "submit",
					className: btnPrimary,
					children: "Create key"
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
				className: "mt-4 space-y-3",
				children: desk.state.apiKeys.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", {
					className: "text-sm text-muted",
					children: "No keys yet."
				}) : desk.state.apiKeys.map((key) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
					className: "rounded-2xl bg-paper p-3",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex items-center justify-between gap-2",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "font-medium",
								children: key.label
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								type: "button",
								className: "text-sm text-signal",
								onClick: () => desk.revokeKey(key.id),
								children: "Revoke"
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "mt-1 break-all font-mono text-xs text-muted",
							children: key.secret
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "mt-1 text-xs text-muted",
							children: key.created
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							type: "button",
							className: `${btnGhost} mt-2`,
							onClick: () => void desk.copyText(key.secret),
							children: "Copy secret"
						})
					]
				}, key.id))
			})
		] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Panel, { children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
				className: "text-2xl",
				children: "Playground"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
				className: "mt-1 text-sm text-muted",
				children: [
					"Sends a demo call with the dialer’s current mode (",
					mode,
					")."
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
				className: "mt-4 block text-sm font-medium",
				htmlFor: "api-to",
				children: "Destination"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
				id: "api-to",
				value: to,
				onChange: (event) => setTo(digitsOnly(event.target.value)),
				className: `${fieldClass} mt-2 h-11 tabular-nums`
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("pre", {
				className: "mt-3 overflow-x-auto rounded-2xl bg-ink p-3 text-xs leading-relaxed text-rail-fg",
				children: sample
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "mt-3 flex flex-wrap gap-2",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
					type: "button",
					className: btnPrimary,
					onClick: () => desk.placeCall(to),
					children: "Send demo call"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
					type: "button",
					className: btnGhost,
					onClick: () => void desk.copyText(sample),
					children: "Copy sample"
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
				className: "mt-4 text-xs text-muted",
				children: ["SIP for devices lives on Profile · ", SIP.server]
			})
		] })]
	})] });
}
function Row({ k, v }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "flex items-center justify-between gap-3",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("dt", {
			className: "text-muted",
			children: k
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("dd", {
			className: "font-medium tabular-nums",
			children: v
		})]
	});
}
var MAIN = [
	{
		id: "home",
		label: "Home",
		icon: House
	},
	{
		id: "money",
		label: "Add money",
		icon: Wallet
	},
	{
		id: "calls",
		label: "Calls",
		icon: Phone
	},
	{
		id: "sms",
		label: "Messages",
		icon: MessageSquare
	},
	{
		id: "routes",
		label: "Test routes",
		icon: Route
	},
	{
		id: "checks",
		label: "Number checks",
		icon: Search,
		beta: true
	}
];
var ACCOUNT = [
	{
		id: "history",
		label: "History",
		icon: Clock
	},
	{
		id: "plan",
		label: "My plan",
		icon: CreditCard
	},
	{
		id: "knowledge",
		label: "Knowledge base",
		icon: BookOpen
	},
	{
		id: "help",
		label: "Help",
		icon: LifeBuoy
	},
	{
		id: "profile",
		label: "Profile",
		icon: User
	}
];
var PRO = [
	{
		id: "numbers",
		label: "Numbers",
		icon: Hash
	},
	{
		id: "ivr",
		label: "IVR Studio",
		icon: GitBranch
	},
	{
		id: "api",
		label: "API keys",
		icon: KeyRound
	}
];
var QUICK = [
	"calls",
	"sms",
	"knowledge",
	"plan"
];
function Shell() {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(RotationProvider, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Frame, {}) });
}
function Frame() {
	const desk = useRotation();
	const { state } = desk;
	const [nav, setNav] = (0, import_react.useState)(false);
	const [palette, setPalette] = (0, import_react.useState)(false);
	(0, import_react.useEffect)(() => {
		if (!desk.toast) return;
		const id = window.setTimeout(() => desk.clearToast(), 3200);
		return () => window.clearTimeout(id);
	}, [desk.toast, desk]);
	(0, import_react.useEffect)(() => {
		const onKey = (event) => {
			if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === "k") {
				event.preventDefault();
				setPalette(true);
			} else if (event.key === "Escape") {
				setPalette(false);
				setNav(false);
			}
		};
		window.addEventListener("keydown", onKey);
		return () => window.removeEventListener("keydown", onKey);
	}, []);
	const go = (page) => {
		if ((page === "numbers" || page === "ivr" || page === "api") && !state.pro) desk.setPro(true);
		desk.goto(page);
		setNav(false);
		setPalette(false);
	};
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "min-h-screen bg-paper text-ink lg:flex",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("header", {
				className: "sticky top-0 z-30 border-b border-line bg-card lg:hidden",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex items-center gap-3 px-3 py-2",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							type: "button",
							"aria-label": "Open menu",
							onClick: () => setNav(true),
							className: "grid h-11 w-11 place-items-center rounded-full",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Menu, {})
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Mark, {}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "font-serif text-lg",
							children: "RotationCall"
						})
					]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "flex gap-2 overflow-x-auto px-3 pb-3",
					children: QUICK.map((id) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						type: "button",
						onClick: () => go(id),
						className: `h-10 shrink-0 rounded-full px-4 text-sm ${state.page === id ? "bg-signal text-signal-ink" : "bg-paper text-ink ring-1 ring-line"}`,
						children: labelFor(id)
					}, id))
				})]
			}),
			nav ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "fixed inset-0 z-40 lg:hidden",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
					type: "button",
					"aria-label": "Close menu",
					className: "absolute inset-0 bg-ink/50",
					onClick: () => setNav(false)
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "absolute inset-y-0 left-0 flex w-72 max-w-[85vw] flex-col bg-ink",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "flex justify-end p-2",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							type: "button",
							"aria-label": "Close",
							onClick: () => setNav(false),
							className: "grid h-11 w-11 place-items-center text-rail-fg",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(X, {})
						})
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Rail, {
						onPick: go,
						onSearch: () => {
							setNav(false);
							setPalette(true);
						}
					})]
				})]
			}) : null,
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("aside", {
				className: "sticky top-0 hidden h-screen w-64 shrink-0 flex-col bg-ink lg:flex",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Rail, {
					onPick: go,
					onSearch: () => setPalette(true)
				})
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("main", {
				className: "min-w-0 flex-1",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "mx-auto w-full max-w-5xl px-4 py-5 sm:px-6 sm:py-8",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "mb-4 flex justify-end",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
								className: "sr-only",
								htmlFor: "country",
								children: "Country"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("select", {
								id: "country",
								value: state.country,
								onChange: (event) => desk.setCountry(event.target.value),
								className: "h-11 rounded-full bg-card px-3 text-sm ring-1 ring-line",
								children: COUNTRIES.map((country) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
									value: country.id,
									children: country.label
								}, country.id))
							})]
						}),
						!state.subscribed ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "mb-5 flex flex-wrap items-center justify-between gap-3 rounded-card bg-brass-soft px-4 py-3",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "font-medium",
								children: "Subscription required"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "text-sm text-muted",
								children: "Activate your access plan to use SMS, calls, and usage."
							})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								type: "button",
								className: btnPrimary,
								onClick: () => desk.activate(),
								children: "Activate"
							})]
						}) : null,
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Page, {})
					]
				})
			}),
			desk.toast ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				role: "status",
				className: "fixed inset-x-4 bottom-4 z-50 mx-auto max-w-sm rounded-card bg-ink px-4 py-3 text-sm text-rail-fg shadow-lg",
				children: desk.toast
			}) : null,
			palette ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Palette, {
				onClose: () => setPalette(false),
				onGo: go
			}) : null
		]
	});
}
function Rail({ onPick, onSearch }) {
	const { state, setPro } = useRotation();
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "flex h-full flex-col overflow-y-auto px-3 py-4",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "px-2 pb-4",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Wordmark, {})
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
				type: "button",
				onClick: onSearch,
				className: "mb-4 flex h-11 items-center gap-2 rounded-xl bg-rail-line px-3 text-left text-sm text-rail-muted",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Search, { className: "h-4 w-4" }),
					"Go to…",
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "ml-auto text-xs",
						children: "Ctrl K"
					})
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "px-3 pb-1 text-xs tracking-widest text-rail-muted",
				children: "MAIN"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("nav", {
				className: "space-y-1",
				children: MAIN.map((item) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(NavButton, {
					active: state.page === item.id,
					beta: item.beta,
					icon: item.icon,
					label: item.label,
					onClick: () => onPick(item.id)
				}, item.id))
			}),
			state.pro ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "mt-5 px-3 pb-1 text-xs tracking-widest text-rail-muted",
				children: "PROFESSIONAL"
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("nav", {
				className: "space-y-1",
				children: PRO.map((item) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(NavButton, {
					active: state.page === item.id,
					icon: item.icon,
					label: item.label,
					onClick: () => onPick(item.id)
				}, item.id))
			})] }) : null,
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "mt-5 px-3 pb-1 text-xs tracking-widest text-rail-muted",
				children: "ACCOUNT"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("nav", {
				className: "space-y-1",
				children: ACCOUNT.map((item) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(NavButton, {
					active: state.page === item.id,
					icon: item.icon,
					label: item.label,
					onClick: () => onPick(item.id)
				}, item.id))
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "mt-auto rounded-2xl bg-rail-line p-3",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "text-xs text-rail-muted",
						children: "Balance"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "font-serif text-2xl text-rail-fg",
						children: balanceText(state.credit)
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "mt-3 text-sm font-medium text-rail-fg",
						children: "Need more tools?"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "mt-1 text-xs leading-relaxed text-rail-muted",
						children: "Numbers, IVR Studio, and API keys are in Professional."
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						type: "button",
						className: "mt-3 text-sm font-semibold text-signal-bright",
						onClick: () => setPro(!state.pro),
						children: state.pro ? "Switch to Basic" : "Switch to Professional"
					})
				]
			})
		]
	});
}
function NavButton({ active, label, icon: Icon, beta, onClick }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
		type: "button",
		onClick,
		className: `flex h-11 w-full items-center gap-3 rounded-xl px-3 text-left text-sm ${active ? "bg-signal font-semibold text-signal-ink" : "text-rail-fg"}`,
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Icon, { className: "h-4 w-4 shrink-0" }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
				className: "truncate",
				children: label
			}),
			beta ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
				className: `ml-auto text-xs tracking-widest ${active ? "text-signal-ink" : "text-signal-bright"}`,
				children: "BETA"
			}) : null
		]
	});
}
function Page() {
	const { state } = useRotation();
	switch (state.page) {
		case "home": return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(HomePage, {});
		case "money": return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(MoneyPage, {});
		case "calls": return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CallsPage, {});
		case "sms": return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SmsPage, {});
		case "routes": return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(RoutesPage, {});
		case "checks": return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChecksPage, {});
		case "history": return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(HistoryPage, {});
		case "plan": return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(PlanPage, {});
		case "knowledge": return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(KnowledgePage, {});
		case "help": return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(HelpPage, {});
		case "profile": return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ProfilePage, {});
		case "numbers": return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(NumbersPage, {});
		case "ivr": return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(IvrPage, {});
		case "api": return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ApiPage, {});
		default: return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(HomePage, {});
	}
}
function Palette({ onClose, onGo }) {
	const desk = useRotation();
	const [query, setQuery] = (0, import_react.useState)("");
	const pages = (0, import_react.useMemo)(() => {
		const all = [
			...MAIN.map((item) => ({
				id: item.id,
				label: item.label,
				kind: "Page"
			})),
			...ACCOUNT.map((item) => ({
				id: item.id,
				label: item.label,
				kind: "Account"
			})),
			...PRO.map((item) => ({
				id: item.id,
				label: item.label,
				kind: "Professional"
			}))
		];
		const needle = query.trim().toLowerCase();
		return {
			pageHits: all.filter((item) => !needle || item.label.toLowerCase().includes(needle)),
			guideHits: GUIDES.filter((guide) => !needle || guide.title.toLowerCase().includes(needle) || guide.summary.toLowerCase().includes(needle)).slice(0, 6)
		};
	}, [query]);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		className: "fixed inset-0 z-50 flex items-start justify-center bg-ink/50 px-4 pt-16",
		onClick: onClose,
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			role: "dialog",
			"aria-label": "Go to",
			className: "w-full max-w-md rounded-card bg-card p-3 shadow-lg",
			onClick: (event) => event.stopPropagation(),
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
				autoFocus: true,
				value: query,
				onChange: (event) => setQuery(event.target.value),
				placeholder: "Pages and guides",
				className: "h-11 w-full rounded-xl border border-line px-3 text-sm outline-none focus:border-signal",
				onKeyDown: (event) => {
					if (event.key === "Enter" && pages.pageHits[0]) onGo(pages.pageHits[0].id);
				}
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("ul", {
				className: "mt-2 max-h-80 overflow-y-auto",
				children: [pages.pageHits.map((item) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
					type: "button",
					onClick: () => onGo(item.id),
					className: "flex h-11 w-full items-center justify-between rounded-xl px-3 text-left text-sm",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: item.label }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "text-xs text-muted",
						children: item.kind
					})]
				}) }, item.id)), pages.guideHits.map((guide) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
					type: "button",
					onClick: () => {
						desk.openGuide(guide.id);
						onClose();
					},
					className: "flex h-11 w-full items-center justify-between rounded-xl px-3 text-left text-sm",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "truncate",
						children: guide.title
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "text-xs text-muted",
						children: "Guide"
					})]
				}) }, guide.id))]
			})]
		})
	});
}
function labelFor(id) {
	return [
		...MAIN,
		...ACCOUNT,
		...PRO
	].find((item) => item.id === id)?.label ?? id;
}
function Home() {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Shell, {});
}
//#endregion
export { Home as component };
