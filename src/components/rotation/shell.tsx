import { useEffect, useMemo, useState } from "react";
import {
  BookOpen,
  Clock,
  CreditCard,
  GitBranch,
  Hash,
  Home,
  KeyRound,
  LifeBuoy,
  Menu,
  MessageSquare,
  Phone,
  Route,
  Search,
  User,
  Wallet,
  X,
  type LucideIcon,
} from "lucide-react";
import { COUNTRIES, GUIDES, balanceText } from "@/components/rotation/data";
import { Mark, Wordmark, btnPrimary } from "@/components/rotation/chrome";
import { HomePage, HelpPage, HistoryPage, MoneyPage, PlanPage, ProfilePage } from "@/components/rotation/desk";
import { KnowledgePage } from "@/components/rotation/knowledge";
import {
  RotationProvider,
  useRotation,
  type PageId,
} from "@/components/rotation/store";
import {
  ApiPage,
  CallsPage,
  ChecksPage,
  IvrPage,
  NumbersPage,
  RoutesPage,
  SmsPage,
} from "@/components/rotation/voice";

const MAIN: { id: PageId; label: string; icon: LucideIcon; beta?: boolean }[] = [
  { id: "home", label: "Home", icon: Home },
  { id: "money", label: "Add money", icon: Wallet },
  { id: "calls", label: "Calls", icon: Phone },
  { id: "sms", label: "Messages", icon: MessageSquare },
  { id: "routes", label: "Test routes", icon: Route },
  { id: "checks", label: "Number checks", icon: Search, beta: true },
];

const ACCOUNT: { id: PageId; label: string; icon: LucideIcon }[] = [
  { id: "history", label: "History", icon: Clock },
  { id: "plan", label: "My plan", icon: CreditCard },
  { id: "knowledge", label: "Knowledge base", icon: BookOpen },
  { id: "help", label: "Help", icon: LifeBuoy },
  { id: "profile", label: "Profile", icon: User },
];

const PRO: { id: PageId; label: string; icon: LucideIcon }[] = [
  { id: "numbers", label: "Numbers", icon: Hash },
  { id: "ivr", label: "IVR Studio", icon: GitBranch },
  { id: "api", label: "API keys", icon: KeyRound },
];

const QUICK: PageId[] = ["calls", "sms", "knowledge", "plan"];

export function Shell() {
  return (
    <RotationProvider>
      <Frame />
    </RotationProvider>
  );
}

function Frame() {
  const desk = useRotation();
  const { state } = desk;
  const [nav, setNav] = useState(false);
  const [palette, setPalette] = useState(false);

  useEffect(() => {
    if (!desk.toast) return;
    const id = window.setTimeout(() => desk.clearToast(), 3200);
    return () => window.clearTimeout(id);
  }, [desk.toast, desk]);

  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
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

  const go = (page: PageId) => {
    const proOnly = page === "numbers" || page === "ivr" || page === "api";
    if (proOnly && !state.pro) {
      desk.setPro(true);
    }
    desk.goto(page);
    setNav(false);
    setPalette(false);
  };

  return (
    <div className="min-h-screen bg-paper text-ink lg:flex">
      <header className="sticky top-0 z-30 border-b border-line bg-card lg:hidden">
        <div className="flex items-center gap-3 px-3 py-2">
          <button type="button" aria-label="Open menu" onClick={() => setNav(true)} className="grid h-11 w-11 place-items-center rounded-full">
            <Menu />
          </button>
          <Mark />
          <span className="font-serif text-lg">RotationCall</span>
        </div>
        <div className="flex gap-2 overflow-x-auto px-3 pb-3">
          {QUICK.map((id) => (
            <button
              key={id}
              type="button"
              onClick={() => go(id)}
              className={`h-10 shrink-0 rounded-full px-4 text-sm ${state.page === id ? "bg-signal text-signal-ink" : "bg-paper text-ink ring-1 ring-line"}`}
            >
              {labelFor(id)}
            </button>
          ))}
        </div>
      </header>

      {nav ? (
        <div className="fixed inset-0 z-40 lg:hidden">
          <button type="button" aria-label="Close menu" className="absolute inset-0 bg-ink/50" onClick={() => setNav(false)} />
          <div className="absolute inset-y-0 left-0 flex w-72 max-w-[85vw] flex-col bg-ink">
            <div className="flex justify-end p-2">
              <button type="button" aria-label="Close" onClick={() => setNav(false)} className="grid h-11 w-11 place-items-center text-rail-fg">
                <X />
              </button>
            </div>
            <Rail onPick={go} onSearch={() => { setNav(false); setPalette(true); }} />
          </div>
        </div>
      ) : null}

      <aside className="sticky top-0 hidden h-screen w-64 shrink-0 flex-col bg-ink lg:flex">
        <Rail onPick={go} onSearch={() => setPalette(true)} />
      </aside>

      <main className="min-w-0 flex-1">
        <div className="mx-auto w-full max-w-5xl px-4 py-5 sm:px-6 sm:py-8">
          <div className="mb-4 flex justify-end">
            <label className="sr-only" htmlFor="country">
              Country
            </label>
            <select
              id="country"
              value={state.country}
              onChange={(event) => desk.setCountry(event.target.value)}
              className="h-11 rounded-full bg-card px-3 text-sm ring-1 ring-line"
            >
              {COUNTRIES.map((country) => (
                <option key={country.id} value={country.id}>
                  {country.label}
                </option>
              ))}
            </select>
          </div>
          {!state.subscribed ? (
            <div className="mb-5 flex flex-wrap items-center justify-between gap-3 rounded-card bg-brass-soft px-4 py-3">
              <div>
                <p className="font-medium">Subscription required</p>
                <p className="text-sm text-muted">Activate your access plan to use SMS, calls, and usage.</p>
              </div>
              <button type="button" className={btnPrimary} onClick={() => desk.activate()}>
                Activate
              </button>
            </div>
          ) : null}
          <Page />
        </div>
      </main>

      {desk.toast ? (
        <div role="status" className="fixed inset-x-4 bottom-4 z-50 mx-auto max-w-sm rounded-card bg-ink px-4 py-3 text-sm text-rail-fg shadow-lg">
          {desk.toast}
        </div>
      ) : null}
      {palette ? <Palette onClose={() => setPalette(false)} onGo={go} /> : null}
    </div>
  );
}

function Rail({ onPick, onSearch }: { onPick: (page: PageId) => void; onSearch: () => void }) {
  const { state, setPro } = useRotation();
  return (
    <div className="flex h-full flex-col overflow-y-auto px-3 py-4">
      <div className="px-2 pb-4">
        <Wordmark />
      </div>
      <button
        type="button"
        onClick={onSearch}
        className="mb-4 flex h-11 items-center gap-2 rounded-xl bg-rail-line px-3 text-left text-sm text-rail-muted"
      >
        <Search className="h-4 w-4" />
        Go to…
        <span className="ml-auto text-xs">Ctrl K</span>
      </button>
      <p className="px-3 pb-1 text-xs tracking-widest text-rail-muted">MAIN</p>
      <nav className="space-y-1">
        {MAIN.map((item) => (
          <NavButton key={item.id} active={state.page === item.id} beta={item.beta} icon={item.icon} label={item.label} onClick={() => onPick(item.id)} />
        ))}
      </nav>
      {state.pro ? (
        <>
          <p className="mt-5 px-3 pb-1 text-xs tracking-widest text-rail-muted">PROFESSIONAL</p>
          <nav className="space-y-1">
            {PRO.map((item) => (
              <NavButton key={item.id} active={state.page === item.id} icon={item.icon} label={item.label} onClick={() => onPick(item.id)} />
            ))}
          </nav>
        </>
      ) : null}
      <p className="mt-5 px-3 pb-1 text-xs tracking-widest text-rail-muted">ACCOUNT</p>
      <nav className="space-y-1">
        {ACCOUNT.map((item) => (
          <NavButton key={item.id} active={state.page === item.id} icon={item.icon} label={item.label} onClick={() => onPick(item.id)} />
        ))}
      </nav>
      <div className="mt-auto rounded-2xl bg-rail-line p-3">
        <p className="text-xs text-rail-muted">Balance</p>
        <p className="font-serif text-2xl text-rail-fg">{balanceText(state.credit)}</p>
        <p className="mt-3 text-sm font-medium text-rail-fg">Need more tools?</p>
        <p className="mt-1 text-xs leading-relaxed text-rail-muted">Numbers, IVR Studio, and API keys are in Professional.</p>
        <button type="button" className="mt-3 text-sm font-semibold text-signal-bright" onClick={() => setPro(!state.pro)}>
          {state.pro ? "Switch to Basic" : "Switch to Professional"}
        </button>
      </div>
    </div>
  );
}

function NavButton({
  active,
  label,
  icon: Icon,
  beta,
  onClick,
}: {
  active: boolean;
  label: string;
  icon: LucideIcon;
  beta?: boolean;
  onClick: () => void;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={`flex h-11 w-full items-center gap-3 rounded-xl px-3 text-left text-sm ${active ? "bg-signal font-semibold text-signal-ink" : "text-rail-fg"}`}
    >
      <Icon className="h-4 w-4 shrink-0" />
      <span className="truncate">{label}</span>
      {beta ? <span className={`ml-auto text-xs tracking-widest ${active ? "text-signal-ink" : "text-signal-bright"}`}>BETA</span> : null}
    </button>
  );
}

function Page() {
  const { state } = useRotation();
  switch (state.page) {
    case "home":
      return <HomePage />;
    case "money":
      return <MoneyPage />;
    case "calls":
      return <CallsPage />;
    case "sms":
      return <SmsPage />;
    case "routes":
      return <RoutesPage />;
    case "checks":
      return <ChecksPage />;
    case "history":
      return <HistoryPage />;
    case "plan":
      return <PlanPage />;
    case "knowledge":
      return <KnowledgePage />;
    case "help":
      return <HelpPage />;
    case "profile":
      return <ProfilePage />;
    case "numbers":
      return <NumbersPage />;
    case "ivr":
      return <IvrPage />;
    case "api":
      return <ApiPage />;
    default:
      return <HomePage />;
  }
}

function Palette({ onClose, onGo }: { onClose: () => void; onGo: (page: PageId) => void }) {
  const desk = useRotation();
  const [query, setQuery] = useState("");
  const pages = useMemo(() => {
    const all = [
      ...MAIN.map((item) => ({ id: item.id, label: item.label, kind: "Page" })),
      ...ACCOUNT.map((item) => ({ id: item.id, label: item.label, kind: "Account" })),
      ...PRO.map((item) => ({ id: item.id, label: item.label, kind: "Professional" })),
    ];
    const needle = query.trim().toLowerCase();
    const pageHits = all.filter((item) => !needle || item.label.toLowerCase().includes(needle));
    const guideHits = GUIDES.filter(
      (guide) => !needle || guide.title.toLowerCase().includes(needle) || guide.summary.toLowerCase().includes(needle),
    ).slice(0, 6);
    return { pageHits, guideHits };
  }, [query]);

  return (
    <div className="fixed inset-0 z-50 flex items-start justify-center bg-ink/50 px-4 pt-16" onClick={onClose}>
      <div
        role="dialog"
        aria-label="Go to"
        className="w-full max-w-md rounded-card bg-card p-3 shadow-lg"
        onClick={(event) => event.stopPropagation()}
      >
        <input
          autoFocus
          value={query}
          onChange={(event) => setQuery(event.target.value)}
          placeholder="Pages and guides"
          className="h-11 w-full rounded-xl border border-line px-3 text-sm outline-none focus:border-signal"
          onKeyDown={(event) => {
            if (event.key === "Enter" && pages.pageHits[0]) onGo(pages.pageHits[0].id);
          }}
        />
        <ul className="mt-2 max-h-80 overflow-y-auto">
          {pages.pageHits.map((item) => (
            <li key={item.id}>
              <button type="button" onClick={() => onGo(item.id)} className="flex h-11 w-full items-center justify-between rounded-xl px-3 text-left text-sm">
                <span>{item.label}</span>
                <span className="text-xs text-muted">{item.kind}</span>
              </button>
            </li>
          ))}
          {pages.guideHits.map((guide) => (
            <li key={guide.id}>
              <button
                type="button"
                onClick={() => {
                  desk.openGuide(guide.id);
                  onClose();
                }}
                className="flex h-11 w-full items-center justify-between rounded-xl px-3 text-left text-sm"
              >
                <span className="truncate">{guide.title}</span>
                <span className="text-xs text-muted">Guide</span>
              </button>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}

function labelFor(id: PageId) {
  const found = [...MAIN, ...ACCOUNT, ...PRO].find((item) => item.id === id);
  return found?.label ?? id;
}
