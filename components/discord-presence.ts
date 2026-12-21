const userId = "1452582810421559306";
const cdn = "https://cdn.discordapp.com";
export const profileUrl = `https://discord.com/users/${userId}`;
export const presenceUrl = `https://api.decord.gg/v1/users/${userId}`;

const graphemes = new Intl.Segmenter();
const emoji = /[\p{Extended_Pictographic}\p{Emoji_Presentation}\u20e3]/u;
const idPattern = /^\d{16,22}$/;
const hashPattern = /^(a_)?[a-f0-9]{32}$/i;

const activityKinds = {
  0: "playing",
  1: "streaming",
  2: "listening",
  3: "watching",
  5: "competing",
} as const;

export type DiscordActivity = {
  kind: (typeof activityKinds)[keyof typeof activityKinds];
  name: string;
  details: string;
  state: string;
  album?: string;
  largeImage: string;
  smallImage: string;
  start: number | null;
  end: number | null;
  trackUrl?: string;
};

export type Profile = {
  name: string;
  username: string;
  avatar: string;
  banner: string;
  decoration: { animated: string; still: string } | null;
  status: "online" | "idle" | "dnd" | "offline" | null;
  statusMessage: string;
  devices: ("Desktop" | "Mobile" | "Web")[];
  activities: DiscordActivity[];
  invite: string | null;
};

type Timestamps = { start?: unknown; end?: unknown };
type RawActivity = {
  type?: unknown;
  name?: unknown;
  details?: unknown;
  state?: unknown;
  application_id?: unknown;
  assets?: { large_image?: unknown; small_image?: unknown; large_text?: unknown };
  timestamps?: Timestamps;
};

type PresenceResponse = {
  success?: boolean;
  data?: {
    discord_user?: {
      id?: unknown;
      display_name?: unknown;
      global_name?: unknown;
      username?: unknown;
      avatar?: unknown;
      banner?: unknown;
      avatar_decoration_data?: { asset?: unknown; sku_id?: unknown };
    };
    discord_status?: unknown;
    active_on_discord_desktop?: unknown;
    active_on_discord_mobile?: unknown;
    active_on_discord_web?: unknown;
    activities?: (RawActivity | null)[];
    listening_to_spotify?: unknown;
    spotify?: { song?: unknown; artist?: unknown; album?: unknown; album_art_url?: unknown; track_id?: unknown; timestamps?: Timestamps };
    kv?: { JOIN?: unknown };
  };
};

export const fallbackProfile: Profile = {
  name: "! Bhaskar",
  username: "wbhaskar",
  avatar: "501332b7272bce186735bfd70de59c9d",
  banner: "",
  decoration: null,
  status: null,
  statusMessage: "",
  devices: [],
  activities: [],
  invite: null,
};

export function avatarUrl(hash: string, size: number) {
  return hash ? `${cdn}/avatars/${userId}/${hash}.webp?size=${size}` : "";
}

function text(value: unknown) {
  return typeof value === "string" ? value.trim().replace(/\s+/g, " ") : "";
}

function labelText(value: unknown) {
  const label = text(value).replace(/<a?:\w+:\d+>/gi, " ");
  return text(Array.from(graphemes.segment(label), ({ segment }) => emoji.test(segment) ? " " : segment).join(""));
}

function timestamp(value: unknown) {
  return typeof value === "number" && Number.isFinite(value) && value > 0 ? value : null;
}

function spotifyArt(value: unknown) {
  const hash = /^(?:spotify:|https:\/\/i\.scdn\.co\/image\/)([a-f0-9]{40})$/i.exec(text(value));
  return hash ? `https://i.scdn.co/image/${hash[1]}` : "";
}

function activityImage(value: unknown, applicationId: string) {
  const asset = text(value);
  const external = /^mp:(external\/[\w-]+\/https?\/[\w.%@!$&'()*+,;=:\/-]+)$/i.exec(asset);
  if (external) return `https://media.discordapp.net/${external[1]}?width=144&height=144`;
  if (idPattern.test(applicationId) && /^[\w-]+$/.test(asset)) {
    return `${cdn}/app-assets/${applicationId}/${asset}.webp?size=128`;
  }
  return spotifyArt(asset);
}

function readActivities(data: NonNullable<PresenceResponse["data"]>) {
  const raw = Array.isArray(data.activities) ? data.activities : [];
  const spotify = data.listening_to_spotify === true ? data.spotify : undefined;
  const song = labelText(spotify?.song);
  const events: DiscordActivity[] = [];

  if (song) {
    const track = text(spotify?.track_id);
    events.push({ kind: "listening", name: "Spotify", details: song, state: labelText(spotify?.artist), album: labelText(spotify?.album),
      largeImage: spotifyArt(spotify?.album_art_url), smallImage: "", start: timestamp(spotify?.timestamps?.start),
      end: timestamp(spotify?.timestamps?.end), trackUrl: /^[a-z0-9]{22}$/i.test(track) ? `https://open.spotify.com/track/${track}` : undefined });
  }

  for (const activity of raw) {
    if (!activity || typeof activity.type !== "number" || !Object.hasOwn(activityKinds, activity.type)) continue;
    const name = labelText(activity.name);
    if (!name || (song && activity.type === 2 && name === "Spotify")) continue;
    const applicationId = text(activity.application_id);
    events.push({
      kind: activityKinds[activity.type as keyof typeof activityKinds], name,
      details: labelText(activity.details), state: labelText(activity.state),
      largeImage: activityImage(activity.assets?.large_image, applicationId),
      smallImage: activityImage(activity.assets?.small_image, applicationId),
      start: timestamp(activity.timestamps?.start), end: timestamp(activity.timestamps?.end),
    });
  }

  return { events, statusMessage: labelText(raw.find((activity) => activity?.type === 4)?.state) };
}

export function readPresence(payload: PresenceResponse | null): Profile {
  const data = payload?.data;
  const user = data?.discord_user;
  if (payload?.success !== true || !data || user?.id !== userId) throw new Error("Discord presence unavailable");

  const username = labelText(user.username) || fallbackProfile.username;
  const avatar = text(user.avatar);
  const banner = text(user.banner);
  const state = text(data.discord_status);
  const skin = text(user.avatar_decoration_data?.asset);
  const sku = text(user.avatar_decoration_data?.sku_id);
  const invite = /^https:\/\/(?:discord\.gg\/|discord\.com\/invite\/)([a-z0-9_-]+)\/?(?:[?#].*)?$/i.exec(text(data.kv?.JOIN));
  const { events, statusMessage } = readActivities(data);
  const devices: Profile["devices"] = [];
  if (data.active_on_discord_desktop === true) devices.push("Desktop");
  if (data.active_on_discord_mobile === true) devices.push("Mobile");
  if (data.active_on_discord_web === true) devices.push("Web");

  return {
    name: labelText(user.display_name) || labelText(user.global_name) || username,
    username,
    avatar: hashPattern.test(avatar) ? avatar : "",
    banner: hashPattern.test(banner) ? `${cdn}/banners/${userId}/${banner}.webp?size=1024` : "",
    decoration: hashPattern.test(skin) ? {
      animated: `${cdn}/avatar-decoration-presets/${skin}.png?size=128&passthrough=true`,
      still: idPattern.test(sku) ? `${cdn}/media/v1/collectibles-shop/${sku}/static` : "",
    } : null,
    status: state === "online" || state === "idle" || state === "dnd" || state === "offline" ? state : null,
    statusMessage,
    devices,
    activities: events,
    invite: invite ? `https://discord.gg/${invite[1]}` : null,
  };
}
