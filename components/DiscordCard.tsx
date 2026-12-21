"use client";

import { motion, useAnimationControls, useReducedMotion } from "framer-motion";
import { ArrowUpLeft, CheckCircle, Clock, Discord, Gamepad2, Globe, InfoCircle, MinusCircle, Mobile, Monitor, SlashCircle, Spotify, Video, X } from "reicon-react";
import { useEffect, useLayoutEffect, useRef, useState, type CSSProperties } from "react";
import { createPortal } from "react-dom";
import { ContactLink } from "./ContactLink";
import { avatarUrl, fallbackProfile, presenceUrl, profileUrl, readPresence, type DiscordActivity, type Profile } from "./discord-presence";
import { LiquidGlass } from "./glass/LiquidGlass";

const statuses = {
  online: { label: "Online", Icon: CheckCircle },
  idle: { label: "Idle", Icon: Clock },
  dnd: { label: "Do not disturb", Icon: MinusCircle },
  offline: { label: "Offline", Icon: SlashCircle },
};

const activityKinds = {
  playing: { label: "Playing", Icon: Gamepad2 },
  streaming: { label: "Streaming", Icon: Video },
  listening: { label: "Listening", Icon: Spotify },
  watching: { label: "Watching", Icon: Video },
  competing: { label: "Competing", Icon: Gamepad2 },
};

const deviceIcons = { Desktop: Monitor, Mobile, Web: Globe };
const centered = { x: 0, y: 0, scaleX: 1, scaleY: 1 };
const ease = [0.22, 1, 0.36, 1] as const;
const reverseEase = [1 - ease[2], 1 - ease[3], 1 - ease[0], 1 - ease[1]] as const;
const animationDuration = 0.48;
const discordOptics = { bend: 6, depth: 1.1, split: 0, frost: 0, tint: 7 };

function compactTransform(origin: DOMRect, target: DOMRect) {
  return {
    x: origin.left - target.left,
    y: origin.top - target.top,
    scaleX: origin.width / target.width,
    scaleY: origin.height / target.height,
  };
}

export function DiscordCard() {
  const [profile, setProfile] = useState<Profile | null>(null);
  const [origin, setOrigin] = useState<DOMRect | null>(null);
  const compact = useRef<HTMLDivElement>(null);
  const expand = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const lifecycle = new AbortController();
    let nextRefresh: number;

    async function refresh() {
      try {
        const result = await fetch(presenceUrl, {
          cache: "no-store",
          signal: AbortSignal.any([lifecycle.signal, AbortSignal.timeout(7000)]),
        });
        if (!result.ok) throw new Error("Discord presence unavailable");
        const current = readPresence(await result.json());
        if (!lifecycle.signal.aborted) setProfile(current);
      } catch {
        if (!lifecycle.signal.aborted) {
          setProfile((previous) => ({ ...(previous ?? fallbackProfile), status: null, activities: [], devices: [], statusMessage: "" }));
        }
      } finally {
        if (!lifecycle.signal.aborted) nextRefresh = window.setTimeout(refresh, 60_000);
      }
    }

    void refresh();
    return () => {
      lifecycle.abort();
      window.clearTimeout(nextRefresh);
    };
  }, []);

  const current = profile ?? fallbackProfile;
  const featured = current.activities.find(({ kind }) => kind === "playing") ?? current.activities[0];
  const summary = featured ? [featured.name, featured.details].filter(Boolean).join(" · ") : current.statusMessage;
  const SummaryIcon = featured ? activityKinds[featured.kind].Icon : InfoCircle;

  return (
    <>
      <div ref={compact} style={{ opacity: origin ? 0 : undefined }}>
        <LiquidGlass radius={34} className="discord-card" tint="rgb(245 247 255 / .32)">
          <section className="discord-card-inner" aria-labelledby="discord-card-title">
            <div className="discord-heading">
              <div className="discord-card-label">
                <button ref={expand} type="button" className="discord-expand" aria-label="Expand Discord profile"
                  aria-haspopup="dialog" aria-expanded={!!origin} aria-controls={origin ? "discord-profile-dialog" : undefined}
                  onClick={() => setOrigin(compact.current?.getBoundingClientRect() ?? null)}>
                  <ArrowUpLeft size={16} weight="Filled" aria-hidden="true" />
                </button>
                <h2 id="discord-card-title">Discord</h2>
              </div>
              <Presence profile={current} loaded={!!profile} compact />
            </div>
            <div className="discord-profile">
              <Avatar profile={current} />
              <div className="discord-identity">
                <p className="discord-name" title={current.name}>{current.name}</p>
                <p className="discord-username">@{current.username}</p>
              </div>
            </div>
            {summary && <p className="discord-activity">
              <SummaryIcon size={15} weight="Filled" aria-hidden="true" />
              <span title={summary}>{summary}</span>
            </p>}
            <DiscordAction profile={current} />
          </section>
        </LiquidGlass>
      </div>
      {origin && createPortal(
        <DiscordDialog origin={origin} profile={current} loaded={!!profile} onClose={() => {
          setOrigin(null);
          expand.current?.focus({ preventScroll: true });
        }} />,
        document.body,
      )}
    </>
  );
}

function Presence({ profile, loaded, compact = false }: { profile: Profile; loaded: boolean; compact?: boolean }) {
  const status = profile.status ? statuses[profile.status] : null;
  const Icon = status?.Icon ?? InfoCircle;
  const label = status?.label ?? (loaded ? "Unavailable" : "Connecting…");
  return <span className="discord-status" data-status={profile.status ?? "unknown"}>
    <Icon size={12} weight="Filled" aria-hidden="true" />
    {compact && profile.status === "dnd" ? <abbr title={label}>DND</abbr> : label}
  </span>;
}

function Avatar({ profile, large = false }: { profile: Profile; large?: boolean }) {
  const picture = avatarUrl(profile.avatar, large ? 256 : 96);
  const decoration = large ? profile.decoration : null;
  return <span className={`discord-avatar-wrap${large ? " discord-avatar-large" : ""}`} aria-hidden="true">
    <span className="discord-avatar">
      <Discord size={large ? 32 : 19} weight="Filled" />
      {picture && <span className="discord-avatar-image" style={{ backgroundImage: `url(${picture})` }} />}
    </span>
    {decoration && <span className="discord-avatar-decoration" style={{
      "--decoration": `url(${decoration.animated})`,
      "--decoration-still": decoration.still ? `url(${decoration.still})` : "none",
    } as CSSProperties} />}
  </span>;
}

function DiscordAction({ profile }: { profile: Profile }) {
  return <LiquidGlass radius={30} className="glass-control" tint="rgb(242 244 255 / .39)">
    <ContactLink href={profile.invite ?? profileUrl} label={profile.invite ? "Join Discord" : "View profile"} />
  </LiquidGlass>;
}

function formatTime(ms: number) {
  const seconds = Math.floor(ms / 1000);
  const minutes = Math.floor(seconds / 60);
  const hours = Math.floor(minutes / 60);
  return `${hours ? `${hours}:${String(minutes % 60).padStart(2, "0")}` : minutes}:${String(seconds % 60).padStart(2, "0")}`;
}

function ActivityRow({ activity, now }: { activity: DiscordActivity; now: number }) {
  const { label, Icon } = activityKinds[activity.kind];
  const { start, end } = activity;
  const elapsed = start !== null && start <= now ? now - start : null;
  const total = start !== null && end !== null && end > start ? end - start : 0;

  return <li className="discord-rich-activity">
    <span className="discord-activity-art" aria-hidden="true">
      <Icon size={25} weight="Filled" />
      {activity.largeImage && <span className="discord-activity-image" style={{ backgroundImage: `url("${activity.largeImage}")` }} />}
      {activity.smallImage && <span className="discord-activity-small" style={{ backgroundImage: `url("${activity.smallImage}")` }} />}
    </span>
    <div className="discord-activity-content">
      <p className="discord-activity-label">{label}</p>
      <p className="discord-activity-name">{activity.name}</p>
      {activity.details && <p>{activity.trackUrl
        ? <a href={activity.trackUrl} target="_blank" rel="noreferrer">{activity.details}</a>
        : activity.details}</p>}
      {activity.state && <p className="discord-activity-meta">{activity.state}</p>}
      {activity.album && <p className="discord-activity-meta">{activity.album}</p>}
      {elapsed !== null && (total > 0 ? <div className="discord-track">
        <progress value={Math.min(elapsed, total)} max={total} aria-label="Track progress" />
        <span>{formatTime(Math.min(elapsed, total))} / {formatTime(total)}</span>
      </div> : <p className="discord-activity-meta">{formatTime(elapsed)} elapsed</p>)}
    </div>
  </li>;
}

function DiscordDialog({ origin, profile, loaded, onClose }: { origin: DOMRect; profile: Profile; loaded: boolean; onClose: () => void }) {
  const dialog = useRef<HTMLDialogElement>(null);
  const frame = useRef<HTMLDivElement>(null);
  const closing = useRef(false);
  const closeTimeout = useRef<number | undefined>(undefined);
  const controls = useAnimationControls();
  const reducedMotion = useReducedMotion();
  const [now, setNow] = useState(Date.now);
  const hasTiming = profile.activities.some(({ start }) => start !== null);

  useEffect(() => {
    if (!hasTiming) return;
    const clock = window.setInterval(() => setNow(Date.now()), 1000);
    return () => window.clearInterval(clock);
  }, [hasTiming]);

  useLayoutEffect(() => {
    const element = dialog.current;
    const layout = frame.current;
    if (!element || !layout) return;
    closing.current = false;
    controls.set(centered);
    element.showModal();
    if (!reducedMotion) {
      controls.set(compactTransform(origin, layout.getBoundingClientRect()));
      void controls.start({ ...centered, transition: { duration: animationDuration, ease } });
    }
    return () => {
      window.clearTimeout(closeTimeout.current);
      controls.stop();
      if (element.open) element.close();
    };
  }, [controls, origin, reducedMotion]);

  function close() {
    const element = dialog.current;
    const layout = frame.current;
    if (!element?.open || !layout || closing.current) return;
    closing.current = true;

    function finish() {
      if (!element?.open) return;
      window.clearTimeout(closeTimeout.current);
      controls.stop();
      element.close();
      onClose();
    }

    if (reducedMotion) {
      finish();
      return;
    }

    // Release the native modal even if a suspended animation never settles.
    closeTimeout.current = window.setTimeout(finish, animationDuration * 1000 + 120);
    void controls.start({
      ...compactTransform(origin, layout.getBoundingClientRect()),
      transition: { duration: animationDuration, ease: reverseEase },
    }).then(finish);
  }

  // Use Glisse's live backdrop path here so the lens sees the hero above the marked wallpaper.
  return <dialog ref={dialog} id="discord-profile-dialog" className="discord-dialog" data-over aria-labelledby="discord-profile-name"
    onCancel={(event) => { event.preventDefault(); close(); }}
    onKeyDown={(event) => { if (event.key === "Escape") { event.preventDefault(); close(); } }}
    onClick={(event) => { if (event.currentTarget === event.target) close(); }}>
    <div ref={frame} className="discord-modal-frame">
    <motion.div className="discord-modal-motion" animate={controls}>
      <LiquidGlass radius={36} className="discord-modal-glass" optics={discordOptics}>
        <div className="discord-modal-inner">
          <div className="discord-modal-topline">
            <p><Discord size={20} weight="Filled" aria-hidden="true" /> Discord</p>
            <button type="button" className="discord-close" aria-label="Close Discord profile" onClick={close}>
              <X size={18} weight="Filled" aria-hidden="true" />
            </button>
          </div>
          <div className="discord-modal-body">
            <header className="discord-modal-profile" style={profile.banner ? { backgroundImage: `linear-gradient(rgb(246 240 249 / .48), rgb(246 240 249 / .84)), url(${profile.banner})` } : undefined}>
              <Avatar profile={profile} large />
              <div className="discord-modal-identity">
                <h2 id="discord-profile-name">{profile.name}</h2>
                <p className="discord-username">@{profile.username}</p>
                <Presence profile={profile} loaded={loaded} />
              </div>
            </header>
            {profile.statusMessage && <p className="discord-status-message">{profile.statusMessage}</p>}
            {!!profile.devices.length && <ul className="discord-devices" aria-label="Active Discord clients">
              {profile.devices.map((device) => {
                const Icon = deviceIcons[device];
                return <li key={device}><Icon size={14} weight="Filled" aria-hidden="true" />{device}</li>;
              })}
            </ul>}
            <section className="discord-activity-list" aria-labelledby="discord-activity-title">
              <h3 id="discord-activity-title">Activity</h3>
              {profile.activities.length ? <ul>
                {profile.activities.map((activity, index) => <ActivityRow key={`${activity.name}-${activity.kind}-${index}`} activity={activity} now={now} />)}
              </ul> : <p className="discord-activity-meta">{profile.status ? "No activity shared" : "Activity unavailable"}</p>}
            </section>
          </div>
          <div className="discord-modal-actions">
            {profile.invite && <a className="discord-profile-link" href={profileUrl} target="_blank" rel="noreferrer">View profile</a>}
            <DiscordAction profile={profile} />
          </div>
        </div>
      </LiquidGlass>
    </motion.div>
    </div>
  </dialog>;
}
