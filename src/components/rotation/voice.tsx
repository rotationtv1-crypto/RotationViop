import { useEffect, useRef, useState, type ReactNode } from "react";
import { Delete, Phone } from "lucide-react";
import {
  SIP,
  SMS_RATE,
  ROUTES,
  badgeFor,
  digitsOnly,
  inspectNumber,
  moneyText,
  poolLines,
  pretty,
  routeById,
  smsMeta,
  type CallerMode,
} from "@/components/rotation/data";
import { ModeBadge, PageHeader, Panel, ProBadge, btnGhost, btnPrimary, fieldClass } from "@/components/rotation/chrome";
import { callingFrom, modeBadge, useRotation } from "@/components/rotation/store";

const KEYS = [
  { d: "1", sub: "" },
  { d: "2", sub: "ABC" },
  { d: "3", sub: "DEF" },
  { d: "4", sub: "GHI" },
  { d: "5", sub: "JKL" },
  { d: "6", sub: "MNO" },
  { d: "7", sub: "PQRS" },
  { d: "8", sub: "TUV" },
  { d: "9", sub: "WXYZ" },
  { d: "*", sub: "" },
  { d: "0", sub: "+" },
  { d: "#", sub: "" },
];

function shownDial(value: string) {
  if (!value) return "";
  if (/^\d+$/.test(value)) return pretty(value);
  return value;
}

export function CallsPage() {
  const desk = useRotation();
  const { state } = desk;
  const [dialed, setDialed] = useState("");
  const [draftFixed, setDraftFixed] = useState(state.fixedNumber);
  const [draftPool, setDraftPool] = useState(state.poolText);

  useEffect(() => setDraftFixed(state.fixedNumber), [state.fixedNumber]);
  useEffect(() => setDraftPool(state.poolText), [state.poolText]);

  const dialedRef = useRef(dialed);
  dialedRef.current = dialed;
  const placeRef = useRef(desk.placeCall);
  placeRef.current = desk.placeCall;

  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      if (state.page !== "calls") return;
      if (event.metaKey || event.ctrlKey || event.altKey) return;
      const target = event.target as HTMLElement | null;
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

  return (
    <div>
      <PageHeader
        eyebrow="Calls"
        title="Dialer"
        lede="The badge on the handset is the caller ID this call will present. Change it beside the phone, then place a couple of calls."
      />
      <div className="grid items-start gap-6 lg:grid-cols-[minmax(0,22rem)_minmax(0,1fr)]">
        <div className="mx-auto w-full max-w-sm rounded-card bg-ink p-3 text-rail-fg shadow-sm">
          <div className="rounded-3xl bg-card px-4 pb-4 pt-3 text-ink">
            <div className="flex items-center justify-between text-xs text-muted">
              <span>Rotation</span>
              <span className="font-medium text-ink">9:41</span>
              <span>LTE</span>
            </div>
            <div className="mt-4 flex items-center justify-between">
              <h2 className="text-xl">Dialer</h2>
              <ModeBadge label={badge} />
            </div>
            <p
              aria-live="polite"
              className={`mt-4 min-h-12 font-medium tabular-nums tracking-wide ${dialed ? "text-3xl text-ink" : "text-lg text-muted"}`}
            >
              {dialed ? shownDial(dialed) : "Enter a number"}
            </p>
            <dl className="mt-4 grid grid-cols-3 gap-2 border-y border-line py-3 text-xs">
              <div>
                <dt className="text-muted">Calling from</dt>
                <dd className="mt-1 font-medium text-ink">{from}</dd>
              </div>
              <div>
                <dt className="text-muted">Route</dt>
                <dd className="mt-1 font-medium text-ink">{route.name.replace("Relay ", "")}</dd>
              </div>
              <div>
                <dt className="text-muted">Credit</dt>
                <dd className="mt-1 font-medium tabular-nums text-ink">${state.credit.toFixed(2)}</dd>
              </div>
            </dl>
            <div className="mt-3 grid grid-cols-3 gap-2">
              {KEYS.map((key) => (
                <button
                  key={key.d}
                  type="button"
                  onClick={() => setDialed((current) => (current + key.d).slice(0, 18))}
                  className="flex h-14 flex-col items-center justify-center rounded-2xl bg-paper text-ink ring-1 ring-line"
                >
                  <span className="text-xl font-medium leading-none">{key.d}</span>
                  <span className="mt-1 h-3 text-xs tracking-widest text-muted">{key.sub}</span>
                </button>
              ))}
            </div>
            <div className="mt-3 grid grid-cols-3 items-center">
              <span />
              <button
                type="button"
                aria-label="Call"
                onClick={() => desk.placeCall(dialed)}
                className="mx-auto grid h-16 w-16 place-items-center rounded-full bg-signal text-signal-ink"
              >
                <Phone />
              </button>
              <button
                type="button"
                aria-label="Delete digit"
                onClick={() => setDialed((current) => current.slice(0, -1))}
                className="mx-auto grid h-12 w-12 place-items-center rounded-full text-muted"
              >
                <Delete />
              </button>
            </div>
            {!state.subscribed ? (
              <p className="mt-2 text-center text-xs text-muted">Activate the access plan to place the call.</p>
            ) : null}
            <div className="mt-3 grid grid-cols-5 gap-1 border-t border-line pt-3 text-center text-xs">
              {(
                [
                  ["home", "Home"],
                  ["calls", "Dialer"],
                  ["sms", "SMS"],
                  ["money", "Billing"],
                  ["history", "Activity"],
                ] as const
              ).map(([id, label]) => (
                <button
                  key={id}
                  type="button"
                  onClick={() => desk.goto(id)}
                  className={`min-h-11 rounded-lg ${state.page === id ? "font-semibold text-signal" : "text-muted"}`}
                >
                  {label}
                </button>
              ))}
            </div>
          </div>
        </div>

        <div className="space-y-4">
          {state.pro ? (
            <Panel>
              <div className="flex items-start justify-between gap-3">
                <div>
                  <h2 className="text-2xl">Caller ID</h2>
                  <p className="mt-1 text-sm text-muted">Pick a mode. The handset badge updates immediately.</p>
                </div>
                <ModeBadge label={badge} />
              </div>
              <div className="mt-4 space-y-2">
                <ModeCard
                  title="A fixed number"
                  body="The same digits go out on every call."
                  active={state.callerMode === "fixed"}
                  onPick={() => desk.setCallerMode("fixed")}
                >
                  <input
                    aria-label="Fixed caller ID"
                    inputMode="numeric"
                    value={draftFixed}
                    onChange={(event) => setDraftFixed(digitsOnly(event.target.value))}
                    placeholder="14045550110"
                    className={`${fieldClass} h-11 font-medium tabular-nums`}
                  />
                  {dirtyFixed ? <p className="text-xs text-brass">Unsaved number</p> : null}
                </ModeCard>
                <ModeCard
                  title="Rotate number"
                  body="A different relay-bank number is used on each call."
                  active={state.callerMode === "rotate"}
                  onPick={() => desk.setCallerMode("rotate")}
                />
                <ModeCard
                  title="Rotate from my numbers"
                  body="One number per line. Each call takes the next line."
                  active={state.callerMode === "pool"}
                  onPick={() => desk.setCallerMode("pool")}
                >
                  <textarea
                    aria-label="Number pool"
                    value={draftPool}
                    onChange={(event) => setDraftPool(event.target.value)}
                    rows={5}
                    className={`${fieldClass} py-2 font-medium tabular-nums`}
                  />
                  <p className="text-xs text-muted">
                    {poolLines(draftPool).length} usable {poolLines(draftPool).length === 1 ? "number" : "numbers"}
                    {dirtyPool ? " · unsaved" : ""}
                  </p>
                </ModeCard>
              </div>
              <div className="mt-4 flex flex-wrap gap-2">
                <button
                  type="button"
                  className={btnPrimary}
                  onClick={() => {
                    if (state.callerMode === "pool") desk.savePool(draftPool);
                    else if (state.callerMode === "fixed") desk.saveFixed(draftFixed);
                    else desk.flash("Rotate is on. Each call takes the next relay-bank number.");
                  }}
                >
                  Save caller ID
                </button>
                <button type="button" className={btnGhost} onClick={() => desk.clearCaller()}>
                  Clear caller ID
                </button>
                <button type="button" className={btnGhost} onClick={() => desk.openGuide("choose-strategy")}>
                  Read the guide
                </button>
              </div>
            </Panel>
          ) : (
            <Panel>
              <h2 className="text-2xl">Number people see</h2>
              <p className="mt-1 text-sm text-muted">
                Basic presents one number. Switch to Professional for rotate and pool.
              </p>
              {state.callerMode !== "fixed" ? (
                <p className="mt-3 text-sm text-ink">
                  The dialer is still set to <span className="font-semibold">{badgeFor(state.callerMode, state.fixedNumber)}</span>.
                  Saving here switches it to a fixed number.
                </p>
              ) : null}
              <label className="mt-4 block text-sm font-medium" htmlFor="seen">
                Number people see
              </label>
              <input
                id="seen"
                inputMode="numeric"
                value={draftFixed}
                onChange={(event) => setDraftFixed(digitsOnly(event.target.value))}
                className={`${fieldClass} mt-2 h-11 tabular-nums`}
              />
              <div className="mt-4 flex flex-wrap gap-2">
                <button type="button" className={btnPrimary} onClick={() => desk.saveFixed(draftFixed)}>
                  Save number
                </button>
                <button type="button" className={btnGhost} onClick={() => desk.setPro(true)}>
                  Switch to Professional
                </button>
              </div>
            </Panel>
          )}
          <p className="text-sm text-muted">
            Active route {route.name} · ${route.rate.toFixed(4)}/min. Keys 0–9, star, and hash type into the handset
            when you are not in a field. Enter places the call.
          </p>
        </div>
      </div>
    </div>
  );
}

function ModeCard({
  title,
  body,
  active,
  onPick,
  children,
}: {
  title: string;
  body: string;
  active: boolean;
  onPick: () => void;
  children?: ReactNode;
}) {
  return (
    <div className={`rounded-2xl p-3 ring-1 ${active ? "bg-signal-soft ring-signal" : "bg-paper ring-line"}`}>
      <button type="button" onClick={onPick} aria-pressed={active} className="w-full text-left">
        <span className="block text-sm font-semibold">{title}</span>
        <span className="mt-0.5 block text-sm text-muted">{body}</span>
      </button>
      {children ? <div className="mt-3 space-y-2">{children}</div> : null}
    </div>
  );
}

export function SmsPage() {
  const desk = useRotation();
  const [to, setTo] = useState("14045550190");
  const [body, setBody] = useState("");
  const meta = smsMeta(body);
  const route = routeById(desk.state.routeId);

  return (
    <div>
      <PageHeader
        eyebrow="Messages"
        title="SMS"
        lede="One message, priced by segment. Unicode drops the segment size from 160 to 70."
      />
      <div className="grid gap-4 lg:grid-cols-[minmax(0,1fr)_18rem]">
        <Panel>
          <label className="text-sm font-medium" htmlFor="sms-to">
            To
          </label>
          <input
            id="sms-to"
            inputMode="numeric"
            value={to}
            onChange={(event) => setTo(digitsOnly(event.target.value))}
            className={`${fieldClass} mt-2 h-11 tabular-nums`}
          />
          <label className="mt-4 block text-sm font-medium" htmlFor="sms-body">
            Message
          </label>
          <textarea
            id="sms-body"
            value={body}
            onChange={(event) => setBody(event.target.value)}
            rows={6}
            className={`${fieldClass} mt-2 py-3`}
            placeholder="Write the message"
          />
          <button type="button" className={`${btnPrimary} mt-4`} onClick={() => desk.sendSms(to, body)}>
            Send SMS
          </button>
        </Panel>
        <Panel>
          <h2 className="text-xl">This message</h2>
          <dl className="mt-3 space-y-2 text-sm">
            <Row k="Characters" v={String(meta.len)} />
            <Row k="Encoding" v={meta.unicode ? "Unicode · 70" : "GSM · 160"} />
            <Row k="Segments" v={String(meta.segments)} />
            <Row k="Route" v={route.name} />
            <Row k="Price" v={meta.segments ? moneyText(meta.price) : "$0.00"} />
            <Row k="Rate" v={`${moneyText(SMS_RATE)} / segment`} />
          </dl>
        </Panel>
      </div>
    </div>
  );
}

export function RoutesPage() {
  const desk = useRotation();
  return (
    <div>
      <PageHeader
        eyebrow="Routes"
        title="Test routes"
        lede="Pick the relay for the next call or message. Send test checks the published latency and makes it active."
      />
      <div className="grid gap-3">
        {ROUTES.map((route) => {
          const active = desk.state.routeId === route.id;
          return (
            <Panel key={route.id} className={active ? "ring-signal" : ""}>
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div>
                  <h2 className="text-2xl">{route.name}</h2>
                  <p className="mt-1 text-sm text-muted">
                    {route.region} · {route.grade} · {route.latency} ms
                  </p>
                </div>
                <p className="font-medium tabular-nums">${route.rate.toFixed(4)}/min</p>
              </div>
              <div className="mt-4 flex flex-wrap gap-2">
                <button type="button" className={active ? btnPrimary : btnGhost} onClick={() => desk.setRoute(route.id)}>
                  {active ? "Active route" : "Use this route"}
                </button>
                <button type="button" className={btnGhost} onClick={() => desk.setRoute(route.id)}>
                  Send test
                </button>
              </div>
            </Panel>
          );
        })}
      </div>
    </div>
  );
}

export function ChecksPage() {
  const desk = useRotation();
  const [raw, setRaw] = useState("14045550190");
  const result = inspectNumber(raw);
  return (
    <div>
      <PageHeader
        eyebrow="Beta"
        title="Number checks"
        lede="See how a number will be stored, and whether it can be presented as caller ID."
      />
      <Panel>
        <label className="text-sm font-medium" htmlFor="check">
          Number
        </label>
        <input
          id="check"
          value={raw}
          onChange={(event) => setRaw(event.target.value)}
          className={`${fieldClass} mt-2 h-11 tabular-nums`}
        />
        <h2 className="mt-5 text-2xl">{result.headline}</h2>
        <p className="mt-1 text-sm text-muted">{result.note}</p>
        <dl className="mt-4 grid gap-3 sm:grid-cols-2">
          {result.lines.map((line) => (
            <div key={line.k} className="rounded-2xl bg-paper px-3 py-3">
              <dt className="text-xs text-muted">{line.k}</dt>
              <dd className="mt-1 text-sm font-medium">{line.v}</dd>
            </div>
          ))}
        </dl>
        {result.ok ? (
          <button
            type="button"
            className={`${btnPrimary} mt-4`}
            onClick={() => {
              desk.saveFixed(raw);
              desk.goto("calls");
            }}
          >
            Use as fixed caller ID
          </button>
        ) : null}
      </Panel>
    </div>
  );
}

export function NumbersPage() {
  const desk = useRotation();
  const [raw, setRaw] = useState("");
  return (
    <div>
      <PageHeader
        eyebrow="Professional"
        title="Numbers"
        lede="Numbers on this desk. Push any of them into the caller-ID pool."
      />
      <Panel>
        <form
          className="flex flex-col gap-2 sm:flex-row"
          onSubmit={(event) => {
            event.preventDefault();
            desk.addDid(raw);
            setRaw("");
          }}
        >
          <input
            aria-label="Add a number"
            value={raw}
            onChange={(event) => setRaw(digitsOnly(event.target.value))}
            placeholder="14045550110"
            className={`${fieldClass} h-11 tabular-nums`}
          />
          <button type="submit" className={btnPrimary}>
            Add number
          </button>
        </form>
        <ul className="mt-4 divide-y divide-line">
          {desk.state.dids.map((did) => (
            <li key={did} className="flex flex-wrap items-center justify-between gap-2 py-3">
              <span className="font-medium tabular-nums">{pretty(did)}</span>
              <span className="flex gap-2">
                <button type="button" className={btnGhost} onClick={() => desk.addDidToPool(did)}>
                  Add to pool
                </button>
                <button type="button" className={btnGhost} onClick={() => desk.removeDid(did)}>
                  Remove
                </button>
              </span>
            </li>
          ))}
        </ul>
      </Panel>
    </div>
  );
}

export function IvrPage() {
  const desk = useRotation();
  const ivr = desk.state.ivr;
  const update = (next: typeof ivr) => desk.setIvr(next);
  return (
    <div>
      <PageHeader
        eyebrow="Professional"
        title="IVR Studio"
        lede="A three-key greeting. Edits stay on this device and show in the preview handset."
      />
      <div className="grid gap-4 lg:grid-cols-2">
        <Panel>
          <label className="text-sm font-medium" htmlFor="greet">
            Greeting
          </label>
          <textarea
            id="greet"
            rows={3}
            value={ivr.greeting}
            onChange={(event) => update({ ...ivr, greeting: event.target.value })}
            className={`${fieldClass} mt-2 py-3`}
          />
          <ul className="mt-4 space-y-3">
            {ivr.options.map((option, index) => (
              <li key={option.digit} className="grid gap-2 sm:grid-cols-[4rem_minmax(0,1fr)_9rem]">
                <input
                  aria-label={`Digit ${index + 1}`}
                  value={option.digit}
                  onChange={(event) => {
                    const options = ivr.options.map((item, itemIndex) =>
                      itemIndex === index ? { ...item, digit: digitsOnly(event.target.value, 2) } : item,
                    );
                    update({ ...ivr, options });
                  }}
                  className={`${fieldClass} h-11 text-center tabular-nums`}
                />
                <input
                  aria-label={`Label ${index + 1}`}
                  value={option.label}
                  onChange={(event) => {
                    const options = ivr.options.map((item, itemIndex) =>
                      itemIndex === index ? { ...item, label: event.target.value } : item,
                    );
                    update({ ...ivr, options });
                  }}
                  className={`${fieldClass} h-11`}
                />
                <select
                  aria-label={`Action ${index + 1}`}
                  value={option.action}
                  onChange={(event) => {
                    const options = ivr.options.map((item, itemIndex) =>
                      itemIndex === index ? { ...item, action: event.target.value } : item,
                    );
                    update({ ...ivr, options });
                  }}
                  className={`${fieldClass} h-11`}
                >
                  <option>Queue</option>
                  <option>Voicemail</option>
                  <option>Repeat</option>
                </select>
              </li>
            ))}
          </ul>
        </Panel>
        <Panel className="bg-ink text-rail-fg ring-0">
          <p className="text-xs tracking-widest text-rail-muted">PREVIEW</p>
          <h2 className="mt-2 text-2xl text-rail-fg">Incoming menu</h2>
          <p className="mt-3 text-sm leading-relaxed text-rail-fg">{ivr.greeting}</p>
          <ul className="mt-4 space-y-2">
            {ivr.options.map((option) => (
              <li key={option.digit} className="flex items-center justify-between rounded-2xl bg-rail-line px-3 py-3 text-sm">
                <span>
                  Press {option.digit} · {option.label}
                </span>
                <span className="text-signal-bright">{option.action}</span>
              </li>
            ))}
          </ul>
        </Panel>
      </div>
    </div>
  );
}

export function ApiPage() {
  const desk = useRotation();
  const [label, setLabel] = useState("Desk key");
  const [to, setTo] = useState("14045550190");
  const mode: CallerMode = desk.state.callerMode;
  const secret = desk.state.apiKeys[0]?.secret ?? "rc_live_your_key";
  const sample = `curl -X POST https://api.rotationcall.invalid/v1/calls \\
  -H "Authorization: Bearer ${secret}" \\
  -d '{"to":"${digitsOnly(to)}","caller_id":"${mode}"}'`;

  return (
    <div>
      <PageHeader
        eyebrow="Professional"
        title="API keys"
        lede="Keys in this preview never leave the browser. The sample host is .invalid on purpose."
      />
      <div className="grid gap-4 lg:grid-cols-2">
        <Panel>
          <div className="flex items-center gap-2">
            <h2 className="text-2xl">Keys</h2>
            <ProBadge />
          </div>
          <form
            className="mt-4 flex flex-col gap-2 sm:flex-row"
            onSubmit={(event) => {
              event.preventDefault();
              desk.createKey(label);
            }}
          >
            <input
              aria-label="Key label"
              value={label}
              onChange={(event) => setLabel(event.target.value)}
              className={`${fieldClass} h-11`}
            />
            <button type="submit" className={btnPrimary}>
              Create key
            </button>
          </form>
          <ul className="mt-4 space-y-3">
            {desk.state.apiKeys.length === 0 ? (
              <li className="text-sm text-muted">No keys yet.</li>
            ) : (
              desk.state.apiKeys.map((key) => (
                <li key={key.id} className="rounded-2xl bg-paper p-3">
                  <div className="flex items-center justify-between gap-2">
                    <p className="font-medium">{key.label}</p>
                    <button type="button" className="text-sm text-signal" onClick={() => desk.revokeKey(key.id)}>
                      Revoke
                    </button>
                  </div>
                  <p className="mt-1 break-all font-mono text-xs text-muted">{key.secret}</p>
                  <p className="mt-1 text-xs text-muted">{key.created}</p>
                  <button type="button" className={`${btnGhost} mt-2`} onClick={() => void desk.copyText(key.secret)}>
                    Copy secret
                  </button>
                </li>
              ))
            )}
          </ul>
        </Panel>
        <Panel>
          <h2 className="text-2xl">Playground</h2>
          <p className="mt-1 text-sm text-muted">Sends a demo call with the dialer’s current mode ({mode}).</p>
          <label className="mt-4 block text-sm font-medium" htmlFor="api-to">
            Destination
          </label>
          <input
            id="api-to"
            value={to}
            onChange={(event) => setTo(digitsOnly(event.target.value))}
            className={`${fieldClass} mt-2 h-11 tabular-nums`}
          />
          <pre className="mt-3 overflow-x-auto rounded-2xl bg-ink p-3 text-xs leading-relaxed text-rail-fg">{sample}</pre>
          <div className="mt-3 flex flex-wrap gap-2">
            <button type="button" className={btnPrimary} onClick={() => desk.placeCall(to)}>
              Send demo call
            </button>
            <button type="button" className={btnGhost} onClick={() => void desk.copyText(sample)}>
              Copy sample
            </button>
          </div>
          <p className="mt-4 text-xs text-muted">
            SIP for devices lives on Profile · {SIP.server}
          </p>
        </Panel>
      </div>
    </div>
  );
}

function Row({ k, v }: { k: string; v: string }) {
  return (
    <div className="flex items-center justify-between gap-3">
      <dt className="text-muted">{k}</dt>
      <dd className="font-medium tabular-nums">{v}</dd>
    </div>
  );
}
