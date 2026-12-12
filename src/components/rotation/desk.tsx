import { useState } from "react";
import {
  SIP,
  SUPPORT_NUMBER,
  balanceText,
  moneyText,
  pretty,
  routeById,
} from "@/components/rotation/data";
import { ModeBadge, PageHeader, Panel, btnGhost, btnPrimary, fieldClass } from "@/components/rotation/chrome";
import { callingFrom, modeBadge, useRotation } from "@/components/rotation/store";

export function HomePage() {
  const desk = useRotation();
  const { state } = desk;
  const route = routeById(state.routeId);
  const calls = state.history.filter((item) => item.kind === "call").length;
  const sms = state.history.filter((item) => item.kind === "sms").length;
  return (
    <div>
      <PageHeader
        eyebrow={state.org}
        title={state.displayName}
        lede="Caller ID, balance, and the last few events on this desk."
      />
      <div className="grid gap-3 sm:grid-cols-3">
        <Panel>
          <p className="text-xs tracking-widest text-muted">BALANCE</p>
          <p className="mt-2 font-serif text-3xl tabular-nums">{balanceText(state.credit)}</p>
          <button type="button" className={`${btnGhost} mt-3`} onClick={() => desk.goto("money")}>
            Add money
          </button>
        </Panel>
        <Panel>
          <p className="text-xs tracking-widest text-muted">CALLER ID</p>
          <div className="mt-2">
            <ModeBadge label={modeBadge(state)} />
          </div>
          <p className="mt-2 text-sm">{callingFrom(state)}</p>
          <button type="button" className={`${btnGhost} mt-3`} onClick={() => desk.goto("calls")}>
            Open dialer
          </button>
        </Panel>
        <Panel>
          <p className="text-xs tracking-widest text-muted">ROUTE</p>
          <p className="mt-2 font-serif text-3xl">{route.name.replace("Relay ", "")}</p>
          <p className="mt-2 text-sm text-muted">
            {calls} calls · {sms} SMS in history
          </p>
        </Panel>
      </div>
      <div className="mt-4">
        <Recent />
      </div>
    </div>
  );
}

function Recent() {
  const desk = useRotation();
  const rows = desk.state.history.slice(0, 4);
  return (
    <Panel>
      <div className="flex items-center justify-between">
        <h2 className="text-2xl">Recent</h2>
        <button type="button" className="text-sm font-medium text-signal" onClick={() => desk.goto("history")}>
          All history
        </button>
      </div>
      <ul className="mt-3 divide-y divide-line">
        {rows.map((item) => (
          <li key={item.id} className="flex items-start justify-between gap-3 py-3 text-sm">
            <span>
              <span className="block font-medium">{item.title}</span>
              <span className="text-muted">{item.detail}</span>
            </span>
            <span className="shrink-0 tabular-nums text-muted">{moneyText(item.amount)}</span>
          </li>
        ))}
      </ul>
    </Panel>
  );
}

export function MoneyPage() {
  const desk = useRotation();
  const [amount, setAmount] = useState(25);
  const [method, setMethod] = useState("USDT");
  const amounts = [10, 25, 50, 100];
  const methods = ["USDT", "TON", "BTC"];
  return (
    <div>
      <PageHeader
        eyebrow="Billing"
        title="Add money"
        lede="Simulated balance for this preview. Confirming a top-up does not charge a wallet or a card."
      />
      <Panel>
        <p className="text-sm text-muted">Current balance</p>
        <p className="mt-1 font-serif text-4xl tabular-nums">{balanceText(desk.state.credit)}</p>
        <p className="mt-4 text-sm font-medium">Amount</p>
        <div className="mt-2 flex flex-wrap gap-2">
          {amounts.map((value) => (
            <button
              key={value}
              type="button"
              aria-pressed={amount === value}
              onClick={() => setAmount(value)}
              className={amount === value ? btnPrimary : btnGhost}
            >
              ${value}
            </button>
          ))}
        </div>
        <p className="mt-4 text-sm font-medium">Settlement label</p>
        <div className="mt-2 flex flex-wrap gap-2">
          {methods.map((value) => (
            <button
              key={value}
              type="button"
              aria-pressed={method === value}
              onClick={() => setMethod(value)}
              className={method === value ? btnPrimary : btnGhost}
            >
              {value}
            </button>
          ))}
        </div>
        <button type="button" className={`${btnPrimary} mt-5`} onClick={() => desk.addMoney(amount, method)}>
          Confirm top-up
        </button>
      </Panel>
    </div>
  );
}

export function HistoryPage() {
  const desk = useRotation();
  const [filter, setFilter] = useState<"all" | "call" | "sms" | "topup">("all");
  const rows = desk.state.history.filter((item) => filter === "all" || item.kind === filter);
  const filters = [
    ["all", "All"],
    ["call", "Calls"],
    ["sms", "SMS"],
    ["topup", "Top-ups"],
  ] as const;
  return (
    <div>
      <PageHeader eyebrow="Account" title="History" lede="Calls keep the caller ID that was presented." />
      <div className="mb-4 flex flex-wrap gap-2">
        {filters.map(([id, label]) => (
          <button key={id} type="button" aria-pressed={filter === id} onClick={() => setFilter(id)} className={filter === id ? btnPrimary : btnGhost}>
            {label}
          </button>
        ))}
      </div>
      {rows.length === 0 ? (
        <Panel>
          <p className="text-sm text-muted">Nothing in this filter yet.</p>
        </Panel>
      ) : (
        <ul className="space-y-3">
          {rows.map((item) => (
            <li key={item.id}>
              <Panel>
                <div className="flex flex-wrap items-start justify-between gap-3">
                  <div>
                    <p className="text-xs tracking-widest text-muted">{item.kind.toUpperCase()}</p>
                    <h2 className="mt-1 text-2xl">{item.title}</h2>
                    <p className="mt-1 text-sm text-muted">{item.detail}</p>
                    <p className="mt-1 text-xs text-muted">{item.label}</p>
                  </div>
                  <p className="font-medium tabular-nums">{moneyText(item.amount)}</p>
                </div>
                {item.kind === "call" ? (
                  item.report ? (
                    <p className="mt-3 text-sm text-brass">Reported · {item.report}</p>
                  ) : (
                    <button
                      type="button"
                      className={`${btnGhost} mt-3`}
                      onClick={() => desk.reportActivity(item.id, "Wrong caller ID")}
                    >
                      Wrong caller ID
                    </button>
                  )
                ) : null}
              </Panel>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

export function PlanPage() {
  const desk = useRotation();
  const { state } = desk;
  return (
    <div>
      <PageHeader
        eyebrow="Account"
        title="My plan"
        lede="Access unlocks calls, SMS, and usage. Professional unlocks numbers, IVR Studio, and API keys. Neither bills this preview."
      />
      <div className="grid gap-3 lg:grid-cols-2">
        <Panel>
          <p className="text-xs tracking-widest text-muted">ACCESS</p>
          <h2 className="mt-2 text-3xl">{state.subscribed ? "Active" : "Required"}</h2>
          <p className="mt-2 text-sm text-muted">$29 a month on a live account. Here it is a switch.</p>
          <button
            type="button"
            className={`${state.subscribed ? btnGhost : btnPrimary} mt-4`}
            onClick={() => (state.subscribed ? desk.deactivate() : desk.activate())}
          >
            {state.subscribed ? "Turn off access" : "Activate access plan"}
          </button>
        </Panel>
        <Panel>
          <p className="text-xs tracking-widest text-muted">EDITION</p>
          <h2 className="mt-2 text-3xl">{state.pro ? "Professional" : "Basic"}</h2>
          <p className="mt-2 text-sm text-muted">
            {state.pro ? "Numbers, IVR Studio, and API keys are in the menu." : "Rotation strategies beyond a single number live in Professional."}
          </p>
          <button type="button" className={`${btnPrimary} mt-4`} onClick={() => desk.setPro(!state.pro)}>
            {state.pro ? "Switch to Basic" : "Switch to Professional"}
          </button>
        </Panel>
      </div>
    </div>
  );
}

export function HelpPage() {
  const desk = useRotation();
  const [topic, setTopic] = useState(desk.helpTopic);
  const [message, setMessage] = useState("");
  const topics = ["Calls", "SMS", "Caller ID", "Billing", "Access", "Telegram desk"];
  return (
    <div>
      <PageHeader
        eyebrow="Support"
        title="Help"
        lede={`Call ${SUPPORT_NUMBER} and read PIN ${desk.state.pin}. Or leave a ticket here. It stays on this device.`}
      />
      <div className="grid gap-4 lg:grid-cols-[minmax(0,1fr)_18rem]">
        <Panel>
          <form
            onSubmit={(event) => {
              event.preventDefault();
              if (desk.addTicket(topic, message)) setMessage("");
            }}
          >
            <label className="text-sm font-medium" htmlFor="topic">
              Topic
            </label>
            <select id="topic" value={topic} onChange={(event) => setTopic(event.target.value)} className={`${fieldClass} mt-2 h-11`}>
              {topics.map((item) => (
                <option key={item}>{item}</option>
              ))}
            </select>
            <label className="mt-4 block text-sm font-medium" htmlFor="ticket">
              What happened
            </label>
            <textarea
              id="ticket"
              value={message}
              onChange={(event) => setMessage(event.target.value)}
              rows={5}
              className={`${fieldClass} mt-2 py-3`}
            />
            <button type="submit" className={`${btnPrimary} mt-4`}>
              Open ticket
            </button>
          </form>
        </Panel>
        <Panel>
          <h2 className="text-xl">Open tickets</h2>
          {desk.state.tickets.length === 0 ? (
            <p className="mt-2 text-sm text-muted">None yet.</p>
          ) : (
            <ul className="mt-3 space-y-3">
              {desk.state.tickets.map((ticket) => (
                <li key={ticket.id} className="text-sm">
                  <p className="font-medium">{ticket.topic}</p>
                  <p className="text-muted">{ticket.message}</p>
                  <p className="text-xs text-muted">{ticket.label}</p>
                </li>
              ))}
            </ul>
          )}
        </Panel>
      </div>
    </div>
  );
}

export function ProfilePage() {
  const desk = useRotation();
  const { state } = desk;
  const [reveal, setReveal] = useState(false);
  return (
    <div>
      <PageHeader eyebrow="Account" title="Profile" lede="The name on the desk, the support PIN, and the session in this browser." />
      <div className="grid gap-4 lg:grid-cols-2">
        <Panel>
          <label className="text-sm font-medium" htmlFor="name">
            Desk name
          </label>
          <input
            id="name"
            value={state.displayName}
            onChange={(event) => desk.setDisplayName(event.target.value)}
            className={`${fieldClass} mt-2 h-11`}
          />
          <label className="mt-4 block text-sm font-medium" htmlFor="org">
            Organization
          </label>
          <input
            id="org"
            value={state.org}
            onChange={(event) => desk.setOrg(event.target.value)}
            className={`${fieldClass} mt-2 h-11`}
          />
          <div className="mt-5 flex items-center justify-between gap-3">
            <div>
              <p className="text-sm font-medium">Two-factor authentication</p>
              <p className="text-sm text-muted">{state.twoFa ? "On for this browser" : "Off"}</p>
            </div>
            <button
              type="button"
              role="switch"
              aria-checked={state.twoFa}
              onClick={() => desk.setTwoFa(!state.twoFa)}
              className={`relative h-8 w-14 rounded-full ${state.twoFa ? "bg-signal" : "bg-line"}`}
            >
              <span
                className={`absolute top-1 h-6 w-6 rounded-full bg-card ${state.twoFa ? "left-7" : "left-1"}`}
              />
            </button>
          </div>
        </Panel>
        <Panel className="bg-ink text-rail-fg ring-0">
          <p className="text-xs tracking-widest text-rail-muted">SUPPORT PIN</p>
          <p className="mt-2 font-serif text-4xl tracking-widest text-rail-fg">{state.pin}</p>
          <p className="mt-2 text-sm text-rail-muted">Not your password. Read it to {SUPPORT_NUMBER}.</p>
          <button type="button" className={`${btnPrimary} mt-4`} onClick={() => desk.newPin()}>
            New PIN
          </button>
          <div className="mt-5 border-t border-rail-line pt-4 text-sm">
            <p className="font-medium text-rail-fg">This browser</p>
            <p className="text-rail-muted">Active session · preview only</p>
          </div>
        </Panel>
        {state.pro ? (
          <Panel>
            <h2 className="text-2xl">SIP login</h2>
            <p className="mt-1 text-sm text-muted">Preview values. The host will not register on the public internet.</p>
            <dl className="mt-4 space-y-2 text-sm">
              <Line k="Server" v={SIP.server} />
              <Line k="Extension" v={SIP.extension} />
              <Line k="Username" v={SIP.username} />
              <Line k="Password" v={reveal ? SIP.password : "••••••••••••"} />
            </dl>
            <button type="button" className={`${btnGhost} mt-4`} onClick={() => setReveal((value) => !value)}>
              {reveal ? "Hide password" : "Reveal password"}
            </button>
          </Panel>
        ) : null}
        <Panel>
          <h2 className="text-2xl">Presented number</h2>
          <p className="mt-2 text-sm text-muted">
            {modeBadge(state)} · {callingFrom(state)}
          </p>
          <p className="mt-2 text-sm text-muted">Owned lines: {state.dids.map((did) => pretty(did)).join(", ") || "None"}</p>
        </Panel>
      </div>
    </div>
  );
}

function Line({ k, v }: { k: string; v: string }) {
  return (
    <div className="flex items-center justify-between gap-3">
      <dt className="text-muted">{k}</dt>
      <dd className="font-medium">{v}</dd>
    </div>
  );
}
