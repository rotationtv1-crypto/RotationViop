import { useEffect, useMemo, useState, type FormEvent } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import {
  GUIDES,
  SIP,
  SUPPORT_NUMBER,
  TOPICS,
  guidesFor,
  topicById,
  type Guide,
} from "@/components/rotation/data";
import { PageHeader, Panel, ProBadge, btnGhost, btnPrimary } from "@/components/rotation/chrome";
import { useRotation } from "@/components/rotation/store";

export function KnowledgePage() {
  const desk = useRotation();
  const [query, setQuery] = useState("");
  const [topicId, setTopicId] = useState<string | null>(null);
  const [articleId, setArticleId] = useState<string | null>(null);
  const [lower, setLower] = useState<null | "status" | "faq" | "terms" | "privacy">(null);

  useEffect(() => {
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
  const topic = topicId ? topicById(topicId) : undefined;

  const openGuide = (guide: Guide) => {
    setArticleId(guide.id);
    setTopicId(guide.topic);
    setLower(null);
  };

  const onSearch = (event: FormEvent) => {
    event.preventDefault();
    const needle = query.trim().toLowerCase();
    if (!needle) return;
    const guide = GUIDES.find(
      (item) =>
        item.title.toLowerCase().includes(needle) ||
        item.summary.toLowerCase().includes(needle) ||
        topicById(item.topic)?.title.toLowerCase().includes(needle),
    );
    if (guide) openGuide(guide);
    else desk.flash("No guide matched that search.");
  };

  if (article && topic) {
    return (
      <ArticleView
        guide={article}
        topicTitle={topic.title}
        onBack={() => setArticleId(null)}
      />
    );
  }

  if (topic) {
    const guides = guidesFor(topic.id);
    return (
      <div>
        <button type="button" className="mb-4 inline-flex items-center gap-1 text-sm font-medium text-signal" onClick={() => setTopicId(null)}>
          <ChevronLeft className="h-4 w-4" />
          All topics
        </button>
        <PageHeader eyebrow="Knowledge base" title={topic.title} lede={topic.blurb} />
        <p className="mb-4 text-sm text-muted">
          {guides.length} {guides.length === 1 ? "guide" : "guides"}
        </p>
        <div className="overflow-hidden rounded-card bg-card ring-1 ring-line">
          {guides.map((guide) => (
            <button
              key={guide.id}
              type="button"
              onClick={() => openGuide(guide)}
              className="flex w-full items-center gap-3 border-b border-line px-4 py-4 text-left last:border-b-0"
            >
              <span className="min-w-0 flex-1">
                <span className="flex flex-wrap items-center gap-2">
                  <span className="font-medium">{guide.title}</span>
                  {guide.pro ? <ProBadge /> : null}
                </span>
                <span className="mt-1 block text-sm text-muted">{guide.summary}</span>
              </span>
              <ChevronRight className="h-4 w-4 shrink-0 text-muted" />
            </button>
          ))}
        </div>
      </div>
    );
  }

  const popular = GUIDES.filter((guide) => guide.popular);

  return (
    <div>
      <PageHeader
        eyebrow="Knowledge base"
        title="How can we help?"
        lede="Step-by-step guides for caller ID, pools, the dialer, billing, and the desk login."
      />
      <form onSubmit={onSearch} className="mb-3">
        <label className="sr-only" htmlFor="guide-search">
          Search guides
        </label>
        <input
          id="guide-search"
          value={query}
          onChange={(event) => setQuery(event.target.value)}
          placeholder="Search guides, e.g. pool, SIP, API key, 2FA"
          className="h-12 w-full rounded-full border border-line bg-card px-5 text-sm outline-none focus:border-signal"
        />
      </form>
      <p className="mb-6 flex flex-wrap items-center gap-x-3 gap-y-2 text-sm text-muted">
        <span>Popular:</span>
        {popular.slice(0, 4).map((guide) => (
          <button key={guide.id} type="button" className="font-medium text-signal" onClick={() => openGuide(guide)}>
            {guide.title}
          </button>
        ))}
      </p>

      <Panel className="bg-ink text-rail-fg ring-0">
        <p className="text-xs font-semibold tracking-widest text-signal-bright">PHONE SUPPORT</p>
        <p className="mt-2 max-w-xl text-sm leading-relaxed text-rail-fg">
          Call us at {SUPPORT_NUMBER}. Give your support PIN to the agent so they can help with the account and open a ticket.
          It is not your password.
        </p>
        <p className="mt-4 text-xs tracking-widest text-rail-muted">YOUR SUPPORT PIN</p>
        <p className="mt-1 font-serif text-4xl tracking-widest text-rail-fg">{desk.state.pin}</p>
        <button type="button" className={`${btnPrimary} mt-4`} onClick={() => desk.newPin()}>
          New PIN
        </button>
      </Panel>

      <h2 className="mb-3 mt-8 text-2xl">Browse by topic</h2>
      <div className="grid gap-3 md:grid-cols-2 xl:grid-cols-3">
        {TOPICS.map((item) => {
          const count = guidesFor(item.id).length;
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => {
                setTopicId(item.id);
                setLower(null);
              }}
              className="rounded-card bg-card p-4 text-left ring-1 ring-line"
            >
              <span className="block font-serif text-xl">{item.title}</span>
              <span className="mt-2 block text-sm leading-relaxed text-muted">{item.blurb}</span>
              <span className="mt-3 block text-xs font-semibold tracking-widest text-signal">
                {count} {count === 1 ? "GUIDE" : "GUIDES"}
              </span>
            </button>
          );
        })}
      </div>

      <Panel className="mt-6">
        <h2 className="text-2xl">Still stuck?</h2>
        <p className="mt-2 max-w-xl text-sm text-muted">
          Open a ticket or leave a note for the desk. Telegram in this preview files the same ticket with that topic.
        </p>
        <div className="mt-4 flex flex-wrap gap-2">
          <button
            type="button"
            className={btnPrimary}
            onClick={() => {
              desk.setHelpTopic("Calls");
              desk.goto("help");
            }}
          >
            Contact support
          </button>
          <button
            type="button"
            className={btnGhost}
            onClick={() => {
              desk.setHelpTopic("Telegram desk");
              desk.goto("help");
            }}
          >
            Telegram
          </button>
        </div>
      </Panel>

      <h2 className="mb-3 mt-8 text-2xl">Popular guides</h2>
      <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
        {popular.map((guide) => (
          <button
            key={guide.id}
            type="button"
            onClick={() => openGuide(guide)}
            className="rounded-card bg-card p-4 text-left ring-1 ring-line"
          >
            <span className="flex items-center gap-2">
              <span className="font-medium">{guide.title}</span>
              {guide.pro ? <ProBadge /> : null}
            </span>
            <span className="mt-2 block text-xs tracking-widest text-muted">
              {topicById(guide.topic)?.title}
            </span>
          </button>
        ))}
      </div>

      <footer className="mt-10 border-t border-line pt-4">
        <div className="flex flex-wrap gap-x-4 gap-y-2 text-sm">
          <FooterButton current={lower} id="status" label="Status" onPick={setLower} />
          <FooterButton current={lower} id="faq" label="FAQ" onPick={setLower} />
          <FooterButton current={lower} id="terms" label="Terms" onPick={setLower} />
          <FooterButton current={lower} id="privacy" label="Privacy" onPick={setLower} />
          <button type="button" className="text-muted" onClick={() => setLower(null)}>
            Docs
          </button>
        </div>
        <Lower lower={lower} />
        <p className="mt-4 text-xs text-muted">© 2026 RotationCall</p>
      </footer>
    </div>
  );
}

function FooterButton({
  current,
  id,
  label,
  onPick,
}: {
  current: string | null;
  id: "status" | "faq" | "terms" | "privacy";
  label: string;
  onPick: (id: "status" | "faq" | "terms" | "privacy" | null) => void;
}) {
  return (
    <button type="button" className={current === id ? "font-semibold text-signal" : "text-muted"} onClick={() => onPick(current === id ? null : id)}>
      {label}
    </button>
  );
}

function Lower({ lower }: { lower: null | "status" | "faq" | "terms" | "privacy" }) {
  if (!lower) return null;
  if (lower === "status") {
    return (
      <Panel className="mt-4">
        <h2 className="text-xl">All relays operational</h2>
        <ul className="mt-3 space-y-2 text-sm">
          {["Relay East", "Relay Central", "Relay West", "Relay Value"].map((name) => (
            <li key={name} className="flex items-center justify-between">
              <span>{name}</span>
              <span className="font-medium text-signal">Operational</span>
            </li>
          ))}
        </ul>
      </Panel>
    );
  }
  if (lower === "faq") {
    const faqs = [
      ["Does rotate change the number mid-call?", "No. A call keeps the number chosen when you pressed Call."],
      ["Is the pool random?", "No. It walks the list from top to bottom, then starts over."],
      ["Will this charge my wallet?", "No. Balance, top-ups, and keys stay in this browser."],
      ["Where is the SIP password?", "Profile, after you switch to Professional. The host is .invalid."],
    ];
    return (
      <div className="mt-4 space-y-2">
        {faqs.map(([q, a]) => (
          <details key={q} className="rounded-card bg-card px-4 py-3 ring-1 ring-line">
            <summary className="cursor-pointer text-sm font-medium">{q}</summary>
            <p className="mt-2 text-sm text-muted">{a}</p>
          </details>
        ))}
      </div>
    );
  }
  if (lower === "terms") {
    return (
      <Panel className="mt-4">
        <h2 className="text-xl">Terms</h2>
        <p className="mt-2 text-sm leading-relaxed text-muted">
          RotationCall in this preview is a demonstration desk. Balances are simulated. Do not place real traffic against the
          .invalid hosts. Caller ID you present on a live network has to be a number you are allowed to use.
        </p>
      </Panel>
    );
  }
  return (
    <Panel className="mt-4">
      <h2 className="text-xl">Privacy</h2>
      <p className="mt-2 text-sm leading-relaxed text-muted">
        The PIN, pool, history, and API keys are stored in this browser only. Clearing site data removes them. The preview does
        not create an account.
      </p>
    </Panel>
  );
}

function ArticleView({ guide, topicTitle, onBack }: { guide: Guide; topicTitle: string; onBack: () => void }) {
  const desk = useRotation();
  const [reveal, setReveal] = useState(false);
  const toc = useMemo(() => guide.sections, [guide]);
  return (
    <div>
      <button type="button" className="mb-4 inline-flex items-center gap-1 text-sm font-medium text-signal" onClick={onBack}>
        <ChevronLeft className="h-4 w-4" />
        {topicTitle}
      </button>
      <div className="grid gap-8 lg:grid-cols-[minmax(0,1fr)_14rem]">
        <article>
          <p className="text-xs font-semibold tracking-widest text-muted">
            {guide.minutes} MIN READ
            {guide.pro ? " · PROFESSIONAL" : ""}
          </p>
          <h1 className="mt-2 text-3xl sm:text-4xl">{guide.title}</h1>
          <p className="mt-3 text-sm leading-relaxed text-muted">{guide.summary}</p>
          {guide.pro ? (
            <div className="mt-4 flex flex-wrap items-center gap-3">
              <ProBadge />
              {!desk.state.pro ? (
                <button type="button" className={btnGhost} onClick={() => desk.setPro(true)}>
                  Switch to Professional
                </button>
              ) : null}
            </div>
          ) : null}
          <div className="mt-6 space-y-6">
            {toc.map((section) => (
              <section key={section.id} id={section.id}>
                <h2 className="text-2xl">{section.heading}</h2>
                <div className="mt-2 space-y-2">
                  {section.paragraphs.map((paragraph) => (
                    <p key={paragraph} className="text-sm leading-relaxed text-ink">
                      {paragraph}
                    </p>
                  ))}
                </div>
              </section>
            ))}
          </div>
          {guide.id === "sip-login" ? (
            <Panel className="mt-6">
              <h2 className="text-xl">This preview</h2>
              <dl className="mt-3 space-y-2 text-sm">
                <Cred k="Server" v={SIP.server} />
                <Cred k="Extension" v={SIP.extension} />
                <Cred k="Username" v={SIP.username} />
                <Cred k="Password" v={reveal ? SIP.password : "••••••••••••"} />
              </dl>
              <button type="button" className={`${btnGhost} mt-3`} onClick={() => setReveal((value) => !value)}>
                {reveal ? "Hide password" : "Reveal password"}
              </button>
            </Panel>
          ) : null}
          <div className="mt-6 flex flex-wrap gap-2">
            <button type="button" className={btnPrimary} onClick={() => desk.goto("calls")}>
              Open the dialer
            </button>
            <button type="button" className={btnGhost} onClick={onBack}>
              Back
            </button>
          </div>
        </article>
        <aside className="lg:pt-16">
          <p className="text-xs font-semibold tracking-widest text-muted">ON THIS PAGE</p>
          <ul className="mt-2 space-y-1">
            {toc.map((section) => (
              <li key={section.id}>
                <a href={`#${section.id}`} className="block py-1 text-sm text-muted">
                  {section.heading}
                </a>
              </li>
            ))}
          </ul>
        </aside>
      </div>
    </div>
  );
}

function Cred({ k, v }: { k: string; v: string }) {
  return (
    <div className="flex items-center justify-between gap-3">
      <dt className="text-muted">{k}</dt>
      <dd className="font-medium">{v}</dd>
    </div>
  );
}
