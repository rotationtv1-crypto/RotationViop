export type CallerMode = "fixed" | "rotate" | "pool";

export type Activity = {
  id: string;
  kind: "call" | "sms" | "topup";
  title: string;
  detail: string;
  amount: number;
  label: string;
  report: string | null;
};

export type ApiKey = {
  id: string;
  label: string;
  secret: string;
  created: string;
};

export type Ticket = {
  id: string;
  topic: string;
  message: string;
  label: string;
};

export type IvrOption = {
  digit: string;
  label: string;
  action: string;
};

export type Ivr = {
  greeting: string;
  options: IvrOption[];
};

export const BANK = [
  "14045550110",
  "14045550128",
  "12125550144",
  "13125550173",
  "17025550191",
];

export const SMS_RATE = 0.008;

export const COUNTRIES = [
  { id: "US", label: "United States", dial: "1" },
  { id: "CA", label: "Canada", dial: "1" },
  { id: "GB", label: "United Kingdom", dial: "44" },
] as const;

export const ROUTES = [
  { id: "east", name: "Relay East", region: "Ashburn", rate: 0.009, latency: 42, grade: "Premium" },
  { id: "central", name: "Relay Central", region: "Dallas", rate: 0.007, latency: 58, grade: "Standard" },
  { id: "west", name: "Relay West", region: "San Jose", rate: 0.011, latency: 71, grade: "Premium" },
  { id: "value", name: "Relay Value", region: "Wholesale", rate: 0.0045, latency: 96, grade: "Economy" },
] as const;

export type RouteId = (typeof ROUTES)[number]["id"];

export const SIP = {
  server: "sip.rotationcall.invalid",
  extension: "1001",
  username: "desk-1001",
  password: "rc-7h2k-desk",
};

export const SUPPORT_NUMBER = "+1 404 555 0199";

export function digitsOnly(value: string, max = 32) {
  return value.replace(/\D/g, "").slice(0, max);
}

export function pretty(raw: string) {
  const d = raw.replace(/\D/g, "");
  if (!d) return "";
  if (d.startsWith("1") && d.length > 1 && d.length <= 11) {
    const rest = d.slice(1);
    const parts = [rest.slice(0, 3), rest.slice(3, 6), rest.slice(6, 10)].filter(Boolean);
    return ["+1", ...parts].join(" ");
  }
  if (d.length <= 10) {
    const parts = [d.slice(0, 3), d.slice(3, 6), d.slice(6, 10)].filter(Boolean);
    return ["+1", ...parts].join(" ");
  }
  return `+${d}`;
}

export function poolLines(text: string) {
  const seen = new Set<string>();
  const lines: string[] = [];
  for (const line of text.split(/[\n,]+/)) {
    const n = digitsOnly(line);
    if (n.length < 8 || n.length > 32 || seen.has(n)) continue;
    seen.add(n);
    lines.push(n);
  }
  return lines;
}

export function routeById(id: string) {
  return ROUTES.find((route) => route.id === id) ?? ROUTES[0];
}

export function badgeFor(mode: CallerMode, fixed: string) {
  if (mode === "rotate") return "ROTATE";
  if (mode === "pool") return "POOL";
  if (digitsOnly(fixed).length < 8) return "NONE";
  return "FIXED";
}

export function balanceText(n: number) {
  const four = n.toFixed(4);
  return four.endsWith("00") ? `$${n.toFixed(2)}` : `$${four}`;
}

export function moneyText(n: number) {
  const abs = Math.abs(n);
  const body = abs > 0 && abs < 0.01 ? abs.toFixed(4) : abs.toFixed(2);
  if (n < 0) return `−$${body}`;
  if (n > 0) return `+$${body}`;
  return `$${body}`;
}

export function smsMeta(body: string) {
  const unicode = /[^\u0000-\u007F]/.test(body);
  const per = unicode ? 70 : 160;
  const len = [...body].length;
  const segments = len === 0 ? 0 : Math.ceil(len / per);
  return { unicode, per, len, segments, price: segments * SMS_RATE };
}

export function inspectNumber(raw: string) {
  const d = digitsOnly(raw, 18);
  if (d.length < 8) {
    return {
      ok: false,
      headline: "Too short",
      note: "Include the country code. Caller ID needs at least 8 digits.",
      lines: [
        { k: "Digits", v: String(d.length) },
        { k: "Limit", v: "32 characters" },
      ],
    };
  }
  const toll = /^1?(800|833|844|855|866|877|888)/.test(d);
  const premium = /^1?900/.test(d);
  const nanp = d.length === 10 || (d.length === 11 && d.startsWith("1"));
  let kind = "International";
  if (premium) kind = "Premium rate";
  else if (toll) kind = "Toll-free";
  else if (nanp) kind = "North America";
  const eligible = !premium && d.length <= 15;
  return {
    ok: eligible,
    headline: eligible ? "Usable as caller ID" : "Not usable as caller ID",
    note: premium
      ? "Premium-rate numbers are blocked."
      : "Digits only, country code included, 32 characters at most.",
    lines: [
      { k: "Shown as", v: pretty(d) },
      { k: "Digits", v: String(d.length) },
      { k: "Type", v: kind },
      { k: "Caller ID", v: eligible ? "Eligible" : "Blocked" },
    ],
  };
}

export type GuideSection = { id: string; heading: string; paragraphs: string[] };

export type Guide = {
  id: string;
  title: string;
  topic: string;
  minutes: number;
  pro: boolean;
  popular: boolean;
  summary: string;
  sections: GuideSection[];
};

export const TOPICS = [
  {
    id: "rotation",
    title: "Rotation strategies",
    blurb: "Fix one caller ID, change it on every call, or walk a list you control.",
  },
  {
    id: "pools",
    title: "Number pools",
    blurb: "Paste your own numbers. Each call takes the next line.",
  },
  {
    id: "devices",
    title: "Devices and SIP",
    blurb: "Use the browser dialer, or register a softphone with the desk login.",
  },
  {
    id: "api",
    title: "API",
    blurb: "Create a key, choose what it can touch, and place a first request.",
  },
  {
    id: "billing",
    title: "Billing and usage",
    blurb: "Add demo balance, read the plan, and replay call and SMS history.",
  },
  {
    id: "security",
    title: "Security",
    blurb: "Turn on a second factor, rotate the support PIN, and keep keys local.",
  },
] as const;

export const GUIDES: Guide[] = [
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
          "The dialer shows the active choice as FIXED, ROTATE, or POOL.",
        ],
      },
      {
        id: "basic",
        heading: "In Basic mode",
        paragraphs: [
          "On the Calls page, use Number people see, then press Save number. Basic always presents that one number.",
        ],
      },
      {
        id: "good",
        heading: "Good to know",
        paragraphs: [
          "Use digits only, with the country code. The caller ID can be up to 32 characters.",
          "If the other person sees a different number, open History and report the call as Wrong caller ID.",
        ],
      },
    ],
  },
  {
    id: "wrong-id",
    title: "If they see the wrong number",
    topic: "rotation",
    minutes: 2,
    pro: false,
    popular: false,
    summary: "What the far end should see, and how to flag a mismatch.",
    sections: [
      {
        id: "expect",
        heading: "What they should see",
        paragraphs: [
          "FIXED presents the number you saved. ROTATE presents one bank number per call. POOL presents the next line in your list, then advances.",
          "The toast after Call names the number that was just presented. History keeps the same pair: destination and caller ID.",
        ],
      },
      {
        id: "report",
        heading: "Report it",
        paragraphs: [
          "Open History, find the call, and press Wrong caller ID. The row keeps the reason. Nothing is sent off this browser in the preview.",
        ],
      },
    ],
  },
  {
    id: "paste-pool",
    title: "Paste a number pool",
    topic: "pools",
    minutes: 2,
    pro: false,
    popular: false,
    summary: "One number per line. RotationCall skips blanks, letters, and duplicates.",
    sections: [
      {
        id: "paste",
        heading: "Build the list",
        paragraphs: [
          "Switch to Professional, open Calls, and choose Rotate from my numbers.",
          "Paste numbers with country codes, one per line. Press Save caller ID. The badge switches to POOL and Calling from shows the next number.",
        ],
      },
      {
        id: "order",
        heading: "Order",
        paragraphs: [
          "Pool mode is a round-robin, not a shuffle. Place two calls and the Calling from line steps to the next saved number.",
          "Owned numbers on the Numbers page can be pushed into the same pool.",
        ],
      },
    ],
  },
  {
    id: "clean-list",
    title: "Clean a list before you save",
    topic: "pools",
    minutes: 2,
    pro: false,
    popular: false,
    summary: "What the pool keeps, and what it drops.",
    sections: [
      {
        id: "rules",
        heading: "Rules",
        paragraphs: [
          "Letters, spaces, plus signs, and punctuation are stripped. A line shorter than 8 digits is dropped. Duplicates are kept once.",
          "Run a suspicious line through Number checks first. Premium-rate numbers are refused as caller ID.",
        ],
      },
    ],
  },
  {
    id: "sip-login",
    title: "Find your SIP login",
    topic: "devices",
    minutes: 3,
    pro: true,
    popular: true,
    summary: "Server, extension, and the password for a desk phone or softphone.",
    sections: [
      {
        id: "where",
        heading: "Where it lives",
        paragraphs: [
          "Professional puts the SIP block on Profile. The values below are for this preview only — the host ends in .invalid and will not register on the public internet.",
          "Copy the server and username into Zoiper, MicroSIP, Linphone, or a desk phone. Use UDP unless your PBX asks for something else.",
        ],
      },
    ],
  },
  {
    id: "browser-call",
    title: "Place a call in the browser",
    topic: "devices",
    minutes: 2,
    pro: false,
    popular: true,
    summary: "The on-screen dialer uses the same caller-ID choice as a phone would.",
    sections: [
      {
        id: "steps",
        heading: "Steps",
        paragraphs: [
          "Activate the access plan, then open Calls. Tap the keypad or use the number keys.",
          "Check Calling from, Route, and Credit. Press the green button. A toast names the mode and the presented number. The charge lands in History.",
        ],
      },
    ],
  },
  {
    id: "softphone",
    title: "Connect a softphone",
    topic: "devices",
    minutes: 4,
    pro: true,
    popular: false,
    summary: "Point a softphone at the preview SIP host and confirm the caller ID mode.",
    sections: [
      {
        id: "setup",
        heading: "Setup",
        paragraphs: [
          "Create an account in the softphone. Domain is the SIP server from Find your SIP login. Username and password match that card.",
          "Set the outbound caller ID in RotationCall, not only in the phone. The desk mode wins: FIXED, ROTATE, or POOL.",
          "If registration fails, the host is .invalid on purpose in this preview. Use the browser dialer to exercise rotation.",
        ],
      },
    ],
  },
  {
    id: "api-keys",
    title: "Create and manage API keys",
    topic: "api",
    minutes: 3,
    pro: true,
    popular: true,
    summary: "A key stays in this browser. Revoke it when you are done with the demo.",
    sections: [
      {
        id: "create",
        heading: "Create",
        paragraphs: [
          "Switch to Professional and open API keys. Name the key and press Create. The secret starts with rc_live_ and is stored only on this device.",
          "Revoke removes it from the list. There is no server behind the preview, so a revoked key was never live.",
        ],
      },
    ],
  },
  {
    id: "first-request",
    title: "Your first API request",
    topic: "api",
    minutes: 3,
    pro: true,
    popular: false,
    summary: "The sample call uses your key and the caller-ID mode already selected on the dialer.",
    sections: [
      {
        id: "sample",
        heading: "Sample",
        paragraphs: [
          "The playground sends a demo call through the same path as the dialer. Activate the access plan first or the request is refused.",
          "caller_id in the sample is fixed, rotate, or pool — the same three modes as Calls.",
        ],
      },
    ],
  },
  {
    id: "add-money",
    title: "Add money",
    topic: "billing",
    minutes: 2,
    pro: false,
    popular: true,
    summary: "Top up the preview balance. Nothing is charged to a wallet or card.",
    sections: [
      {
        id: "topup",
        heading: "Top up",
        paragraphs: [
          "Open Add money, pick an amount and a settlement label (USDT, TON, or BTC), then confirm. The balance updates immediately and History records the credit.",
          "This is a simulated balance for the preview. No network payment runs.",
        ],
      },
    ],
  },
  {
    id: "plan",
    title: "Your plan and renewals",
    topic: "billing",
    minutes: 2,
    pro: false,
    popular: false,
    summary: "Access unlocks calls, SMS, and usage. Professional unlocks numbers, IVR, and API keys.",
    sections: [
      {
        id: "plans",
        heading: "Two switches",
        paragraphs: [
          "Access is the subscription banner. Turn it on from the banner or from My plan. Turn it off again to see the gate return.",
          "Professional is separate. It does not bill in this preview. It reveals Numbers, IVR Studio, and API keys.",
        ],
      },
    ],
  },
  {
    id: "history",
    title: "Read your call and SMS history",
    topic: "billing",
    minutes: 2,
    pro: false,
    popular: false,
    summary: "Every preview call, message, and top-up is listed with the caller ID that was presented.",
    sections: [
      {
        id: "read",
        heading: "Read it",
        paragraphs: [
          "Filter History by calls, messages, or top-ups. Call rows can be marked Wrong caller ID.",
          "Amounts under one cent show four decimal places so a wholesale route does not look free.",
        ],
      },
    ],
  },
  {
    id: "two-fa",
    title: "Turn on two-factor authentication",
    topic: "security",
    minutes: 2,
    pro: false,
    popular: true,
    summary: "A second step for this browser. The preview does not text a code.",
    sections: [
      {
        id: "on",
        heading: "Turn it on",
        paragraphs: [
          "Open Profile and switch Two-factor authentication. The desk stores the choice with the rest of the preview state.",
          "Turning it off is the same switch. Sessions on this page are the browser you are using now.",
        ],
      },
    ],
  },
  {
    id: "pin-sessions",
    title: "Support PIN and sessions",
    topic: "security",
    minutes: 2,
    pro: false,
    popular: false,
    summary: "The PIN is how phone support finds the desk. It is not the password.",
    sections: [
      {
        id: "pin",
        heading: "PIN",
        paragraphs: [
          `Call the desk at ${SUPPORT_NUMBER}. Read the six-digit PIN. Press New PIN to replace it. The new value stays in this browser.`,
          "Do not send the PIN in an API key or paste it into a softphone password field.",
        ],
      },
    ],
  },
];

export function guidesFor(topic: string) {
  return GUIDES.filter((guide) => guide.topic === topic);
}

export function topicById(id: string) {
  return TOPICS.find((topic) => topic.id === id);
}
