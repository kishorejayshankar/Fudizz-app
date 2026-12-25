"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import PostCard from "../components/PostCard";
import {
  BookmarkIcon,
  CheckIcon,
  FlameIcon,
  HomeIcon,
  PinIcon,
  PlusIcon,
  SearchIcon,
  UserIcon,
  UsersIcon,
} from "../components/icons";
import {
  COMMUNITIES,
  CUISINES,
  FLAVOURS,
  NEIGHBOURHOODS,
  SEED_POSTS,
  SPICE_LABELS,
  TEXTURES,
} from "../lib/data";
import type {
  CurrentUser,
  DishPost,
  FoodDNA,
  PostComment,
  SaveStatus,
} from "../lib/types";

type View = "home" | "explore" | "create" | "circles" | "profile";

const KEYS = {
  user: "fudizz_user_v1",
  myPosts: "fudizz_my_posts_v1",
  saves: "fudizz_saves_v1",
  liked: "fudizz_liked_v1",
  follows: "fudizz_follows_v1",
  comments: "fudizz_comments_v1",
  joined: "fudizz_joined_v1",
  reported: "fudizz_reported_v1",
};

function loadJSON<T>(key: string, fallback: T): T {
  try {
    const raw = localStorage.getItem(key);
    return raw ? (JSON.parse(raw) as T) : fallback;
  } catch {
    return fallback;
  }
}

function slugHandle(name: string) {
  const slug = name
    .trim()
    .toLowerCase()
    .replace(/[^a-z0-9 ]/g, "")
    .replace(/\s+/g, ".");
  return `@${slug || "foodlover"}`;
}

const CUISINE_EMOJI: Record<string, string> = {
  Biryani: "🍚",
  "South Indian": "🫓",
  Chettinad: "🍗",
  Andhra: "🌶️",
  "North Indian": "🍛",
  Chinese: "🍜",
  "Street Food": "🌮",
  Seafood: "🐟",
  Desserts: "🍮",
  Bakery: "🥐",
};

const CUISINE_TINT: Record<string, string> = {
  Biryani: "#FDE8C8",
  "South Indian": "#FFF0D6",
  Chettinad: "#FDE3D3",
  Seafood: "#E1F0FA",
  Desserts: "#FBE4F0",
  Bakery: "#F3E8D8",
};

/* ---------------- Small helpers ---------------- */

function SegRow<T extends string | number>({
  options,
  value,
  onChange,
}: {
  options: { value: T; label: string }[];
  value: T;
  onChange: (v: T) => void;
}) {
  return (
    <div className="segmented">
      {options.map((o) => (
        <button
          key={String(o.value)}
          type="button"
          className={o.value === value ? "selected" : ""}
          onClick={() => onChange(o.value)}
          aria-pressed={o.value === value}
        >
          {o.label}
        </button>
      ))}
    </div>
  );
}

function Chips({
  options,
  selected,
  onToggle,
}: {
  options: string[];
  selected: string[];
  onToggle: (v: string) => void;
}) {
  return (
    <div className="chip-row">
      {options.map((o) => (
        <button
          key={o}
          type="button"
          className={selected.includes(o) ? "select-chip selected" : "select-chip"}
          onClick={() => onToggle(o)}
          aria-pressed={selected.includes(o)}
        >
          {selected.includes(o) ? "✓ " : ""}
          {o}
        </button>
      ))}
    </div>
  );
}

/* ---------------- Onboarding (Food DNA) ---------------- */

function Onboarding({
  user,
  editing,
  onDone,
}: {
  user: CurrentUser;
  editing: boolean;
  onDone: (dna: FoodDNA, neighbourhood: string) => void;
}) {
  const [neighbourhood, setNeighbourhood] = useState(user.neighbourhood);
  const [spice, setSpice] = useState(user.dna?.spice ?? 3);
  const [textures, setTextures] = useState<string[]>(user.dna?.textures ?? ["Crispy"]);
  const [cuisines, setCuisines] = useState<string[]>(user.dna?.cuisines ?? []);
  const [diet, setDiet] = useState<FoodDNA["diet"]>(user.dna?.diet ?? "Both");
  const [adventurous, setAdventurous] = useState<FoodDNA["adventurous"]>(
    user.dna?.adventurous ?? "Medium",
  );
  const [budget, setBudget] = useState(user.dna?.budget ?? "₹₹");

  const toggle = (list: string[], setList: (v: string[]) => void, v: string) =>
    setList(list.includes(v) ? list.filter((x) => x !== v) : [...list, v]);

  return (
    <div className="main">
      <div className="onboarding-head">
        <div className="progress-track">
          <div className="progress-bar" style={{ width: editing ? "100%" : "70%" }} />
        </div>
        <h2 className="section-title">
          {editing ? "Your taste card" : `Nice to meet you, ${user.name.split(" ")[0]}!`}
        </h2>
        <p className="section-sub">
          Tell Fudizz how you like food. We will show dishes that fit *your* taste — and
          you can change this anytime.
        </p>
      </div>

      <div className="field">
        <label htmlFor="nb-select">Your area in Chennai</label>
        <select
          id="nb-select"
          className="select-input"
          value={neighbourhood}
          onChange={(e) => setNeighbourhood(e.target.value)}
        >
          {NEIGHBOURHOODS.map((n) => (
            <option key={n}>{n}</option>
          ))}
        </select>
        <p className="field-hint">Only neighbourhood level — we never track your exact location.</p>
      </div>

      <div className="field">
        <span className="field-label">How spicy do you like food?</span>
        <SegRow
          options={[1, 2, 3, 4, 5].map((n) => ({ value: n, label: String(n) }))}
          value={spice}
          onChange={setSpice}
        />
        <div className="spice-scale">
          <span>Mild</span>
          <span>Medium</span>
          <span>Spicy</span>
          <span>Very spicy</span>
          <span>Extra hot</span>
        </div>
        <p className="field-hint">You picked: {SPICE_LABELS[spice - 1]}</p>
      </div>

      <div className="field">
        <span className="field-label">Textures you love (tap any)</span>
        <Chips
          options={TEXTURES}
          selected={textures}
          onToggle={(v) => toggle(textures, setTextures, v)}
        />
      </div>

      <div className="field">
        <span className="field-label">Cuisines you enjoy (tap any)</span>
        <Chips
          options={CUISINES}
          selected={cuisines}
          onToggle={(v) => toggle(cuisines, setCuisines, v)}
        />
      </div>

      <div className="field">
        <span className="field-label">Food preference</span>
        <SegRow
          options={[
            { value: "Veg" as const, label: "Veg" },
            { value: "Non-Veg" as const, label: "Non-Veg" },
            { value: "Both" as const, label: "Both" },
          ]}
          value={diet}
          onChange={setDiet}
        />
      </div>

      <div className="field">
        <span className="field-label">Trying new dishes?</span>
        <SegRow
          options={[
            { value: "Low" as const, label: "I stay safe" },
            { value: "Medium" as const, label: "Sometimes" },
            { value: "High" as const, label: "Always!" },
          ]}
          value={adventurous}
          onChange={setAdventurous}
        />
      </div>

      <div className="field">
        <span className="field-label">Usual budget for one dish</span>
        <SegRow
          options={[
            { value: "₹", label: "Under ₹150" },
            { value: "₹₹", label: "₹150–350" },
            { value: "₹₹₹", label: "₹350+" },
          ]}
          value={budget}
          onChange={setBudget}
        />
      </div>

      <button
        type="button"
        className="btn-primary"
        onClick={() =>
          onDone({ spice, textures, cuisines, diet, adventurous, budget }, neighbourhood)
        }
      >
        <CheckIcon size={19} /> {editing ? "Save my taste" : "Start exploring food"}
      </button>
    </div>
  );
}

/* ---------------- Main app ---------------- */

export default function Home() {
  const [loaded, setLoaded] = useState(false);
  const [user, setUser] = useState<CurrentUser | null>(null);
  const [editingTaste, setEditingTaste] = useState(false);

  const [myPosts, setMyPosts] = useState<DishPost[]>([]);
  const [saves, setSaves] = useState<Record<string, SaveStatus>>({});
  const [likedIds, setLikedIds] = useState<string[]>([]);
  const [follows, setFollows] = useState<string[]>([]);
  const [extraComments, setExtraComments] = useState<Record<string, PostComment[]>>({});
  const [joined, setJoined] = useState<string[]>([]);
  const [reported, setReported] = useState<string[]>([]);

  const [view, setView] = useState<View>("home");
  const [search, setSearch] = useState("");
  const [areaFilter, setAreaFilter] = useState("All areas");
  const [communityFilter, setCommunityFilter] = useState<string | null>(null);
  const [toast, setToast] = useState<string | null>(null);
  const toastTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

  /* Landing form */
  const [loginName, setLoginName] = useState("");
  const [loginArea, setLoginArea] = useState("Anna Nagar");

  /* Create post form */
  const [cDish, setCDish] = useState("");
  const [cPlace, setCPlace] = useState("");
  const [cArea, setCArea] = useState("Anna Nagar");
  const [cCuisine, setCCuisine] = useState("South Indian");
  const [cCommunity, setCCommunity] = useState("dosa");
  const [cSpice, setCSpice] = useState(3);
  const [cTextures, setCTTextures] = useState<string[]>(["Crispy"]);
  const [cFlavours, setCFlavours] = useState<string[]>([]);
  const [cPrice, setCPrice] = useState("₹120–180");
  const [cPortion, setCPortion] = useState("");
  const [cLiked, setCLiked] = useState("");
  const [cChange, setCChange] = useState("");
  const [cAgain, setCAgain] = useState(true);
  const [cPhoto, setCPhoto] = useState<string | null>(null);

  /* Load saved data */
  useEffect(() => {
    setUser(loadJSON<CurrentUser | null>(KEYS.user, null));
    setMyPosts(loadJSON<DishPost[]>(KEYS.myPosts, []));
    setSaves(loadJSON<Record<string, SaveStatus>>(KEYS.saves, {}));
    setLikedIds(loadJSON<string[]>(KEYS.liked, []));
    setFollows(loadJSON<string[]>(KEYS.follows, []));
    setExtraComments(loadJSON<Record<string, PostComment[]>>(KEYS.comments, {}));
    setJoined(loadJSON<string[]>(KEYS.joined, []));
    setReported(loadJSON<string[]>(KEYS.reported, []));
    setLoaded(true);
  }, []);

  /* Save data whenever it changes */
  useEffect(() => {
    if (!loaded) return;
    localStorage.setItem(KEYS.user, JSON.stringify(user));
  }, [user, loaded]);
  useEffect(() => {
    if (!loaded) return;
    localStorage.setItem(KEYS.myPosts, JSON.stringify(myPosts));
  }, [myPosts, loaded]);
  useEffect(() => {
    if (!loaded) return;
    localStorage.setItem(KEYS.saves, JSON.stringify(saves));
  }, [saves, loaded]);
  useEffect(() => {
    if (!loaded) return;
    localStorage.setItem(KEYS.liked, JSON.stringify(likedIds));
  }, [likedIds, loaded]);
  useEffect(() => {
    if (!loaded) return;
    localStorage.setItem(KEYS.follows, JSON.stringify(follows));
  }, [follows, loaded]);
  useEffect(() => {
    if (!loaded) return;
    localStorage.setItem(KEYS.comments, JSON.stringify(extraComments));
  }, [extraComments, loaded]);
  useEffect(() => {
    if (!loaded) return;
    localStorage.setItem(KEYS.joined, JSON.stringify(joined));
  }, [joined, loaded]);
  useEffect(() => {
    if (!loaded) return;
    localStorage.setItem(KEYS.reported, JSON.stringify(reported));
  }, [reported, loaded]);

  const showToast = (msg: string) => {
    setToast(msg);
    if (toastTimer.current) clearTimeout(toastTimer.current);
    toastTimer.current = setTimeout(() => setToast(null), 2600);
  };

  const toggleList = (
    list: string[],
    setList: (v: string[]) => void,
    v: string,
  ) => setList(list.includes(v) ? list.filter((x) => x !== v) : [...list, v]);

  const allPosts = useMemo(
    () => [...myPosts, ...SEED_POSTS].filter((p) => !reported.includes(p.id)),
    [myPosts, reported],
  );

  const matchInfo = (post: DishPost): { score: number; reason: string | null } => {
    const dna = user?.dna;
    if (!dna || post.type === "question")
      return { score: post.author.handle === myHandle ? 1000 : 0, reason: null };
    const reasons: string[] = [];
    let score = 0;
    if (dna.cuisines.includes(post.cuisine)) {
      score += 30;
      reasons.push(`you like ${post.cuisine} food`);
    }
    const diff = Math.abs(dna.spice - post.spice);
    if (diff === 0) {
      score += 25;
      reasons.push("same spice level as you");
    } else if (diff === 1) {
      score += 12;
      reasons.push("close to your spice level");
    }
    if (post.neighbourhood === user.neighbourhood) {
      score += 15;
      reasons.push(`near ${user.neighbourhood}`);
    }
    if (follows.includes(post.author.handle)) {
      score += 25;
      reasons.push(`you follow ${post.author.name.split(" ")[0]}`);
    }
    return {
      score,
      reason: score >= 30 ? reasons.slice(0, 2).join(" · ") : null,
    };
  };

  const myHandle = user ? slugHandle(user.name) : "";

  const feedPosts = useMemo(() => {
    let list = allPosts;
    if (communityFilter) list = list.filter((p) => p.community === communityFilter);
    return [...list]
      .map((p, i) => ({ p, i, score: matchInfo(p).score }))
      .sort((a, b) => b.score - a.score || a.i - b.i)
      .map((x) => x.p);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [allPosts, communityFilter, user, follows]);

  const explorePosts = useMemo(() => {
    const q = search.trim().toLowerCase();
    return allPosts.filter((p) => {
      if (areaFilter !== "All areas" && p.neighbourhood !== areaFilter) return false;
      if (!q) return true;
      const hay = `${p.dish} ${p.place} ${p.cuisine} ${p.neighbourhood} ${p.author.name} ${p.question ?? ""}`.toLowerCase();
      return hay.includes(q);
    });
  }, [allPosts, search, areaFilter]);

  /* ---------- Actions ---------- */

  const handleLike = (id: string) => toggleList(likedIds, setLikedIds, id);

  const handleSave = (id: string) => {
    if (saves[id]) {
      const next = { ...saves };
      delete next[id];
      setSaves(next);
      showToast("Removed from Want to Try");
    } else {
      setSaves({ ...saves, [id]: "saved" });
      showToast("Saved to Want to Try");
    }
  };

  const handleFollow = (handle: string, name: string) => {
    const isFollowing = follows.includes(handle);
    toggleList(follows, setFollows, handle);
    showToast(isFollowing ? `Unfollowed ${name}` : `Following ${name} — their taste matches your feed now`);
  };

  const handleComment = (id: string, text: string) => {
    setExtraComments((prev) => ({
      ...prev,
      [id]: [...(prev[id] ?? []), { author: user?.name ?? "You", text }],
    }));
  };

  const handleReport = (id: string) => {
    setReported((prev) => [...prev, id]);
    showToast("Thanks — reported. Our moderator will review this post.");
  };

  const handlePhoto = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => setCPhoto(String(reader.result));
    reader.readAsDataURL(file);
  };

  const toggleChip = (list: string[], setList: (v: string[]) => void, v: string) =>
    setList(list.includes(v) ? list.filter((x) => x !== v) : [...list, v]);

  const submitPost = () => {
    if (!user) return;
    if (!cDish.trim() || !cPlace.trim()) {
      showToast("Please add dish name and place name");
      return;
    }
    const post: DishPost = {
      id: `my-${Date.now()}`,
      type: "dish",
      author: {
        name: user.name,
        handle: myHandle,
        tasteLine: user.dna
          ? `${SPICE_LABELS[user.dna.spice - 1]} food lover`
          : "Food lover",
        color: "#C2410C",
      },
      dish: cDish.trim(),
      place: cPlace.trim(),
      neighbourhood: cArea,
      cuisine: cCuisine,
      community: cCommunity,
      timeLabel: "Just now",
      emoji: CUISINE_EMOJI[cCuisine] ?? "🍽️",
      tint: CUISINE_TINT[cCuisine] ?? "#FDE8C8",
      image: cPhoto ?? undefined,
      spice: cSpice,
      textures: cTextures,
      flavours: cFlavours,
      portion: cPortion.trim() || "Not added",
      price: cPrice,
      liked: cLiked.trim() || "Shared from my visit — see photos and tags.",
      change: cChange.trim() || "Nothing to change this time.",
      again: cAgain,
      likes: 0,
      comments: [],
    };
    setMyPosts((prev) => [post, ...prev]);
    setCDish("");
    setCPlace("");
    setCPortion("");
    setCLiked("");
    setCChange("");
    setCFlavours([]);
    setCPhoto(null);
    setView("home");
    showToast("Your dish experience is posted. It may help the next food lover!");
  };

  const resetDemo = () => {
    Object.values(KEYS).forEach((k) => localStorage.removeItem(k));
    setUser(null);
    setMyPosts([]);
    setSaves({});
    setLikedIds([]);
    setFollows([]);
    setExtraComments({});
    setJoined([]);
    setReported([]);
    setEditingTaste(false);
    setView("home");
  };

  const renderPost = (post: DishPost) => (
    <PostCard
      key={post.id}
      post={post}
      liked={likedIds.includes(post.id)}
      saved={Boolean(saves[post.id])}
      following={follows.includes(post.author.handle)}
      isMine={post.author.handle === myHandle && Boolean(user)}
      matchReason={matchInfo(post).reason}
      extraComments={extraComments[post.id] ?? []}
      likeCount={post.likes + (likedIds.includes(post.id) ? 1 : 0)}
      onLike={handleLike}
      onSave={handleSave}
      onFollow={handleFollow}
      onComment={handleComment}
      onReport={handleReport}
    />
  );

  /* ---------- Screens ---------- */

  if (!loaded) {
    return (
      <div className="app-shell">
        <div className="main">
          <p className="section-sub">Opening Fudizz…</p>
        </div>
      </div>
    );
  }

  if (!user) {
    return (
      <div className="app-shell">
        <header className="topbar">
          <div className="brand-mark">
            <FlameIcon size={21} />
          </div>
          <div>
            <div className="brand-name">Fudizz</div>
            <div className="brand-tag">Where Food Lovers Connect</div>
          </div>
        </header>

        <div className="landing">
          <span className="landing-badge">Chennai first · Food-first community</span>
          <h1>
            Find food that fits <span className="accent-word">your taste</span>.
          </h1>
          <p className="landing-lede">
            Not just star ratings. Real dish experiences from people who love food like
            you do — what it tastes like, how spicy, how crispy, and whether it suits you.
          </p>

          <div className="landing-card">
            <div className="field">
              <label htmlFor="login-name">Your name</label>
              <input
                id="login-name"
                className="text-input"
                value={loginName}
                onChange={(e) => setLoginName(e.target.value)}
                placeholder="e.g. Kishore"
                autoComplete="name"
              />
            </div>
            <div className="field">
              <label htmlFor="login-area">Your area</label>
              <select
                id="login-area"
                className="select-input"
                value={loginArea}
                onChange={(e) => setLoginArea(e.target.value)}
              >
                {NEIGHBOURHOODS.map((n) => (
                  <option key={n}>{n}</option>
                ))}
              </select>
            </div>
            <button
              type="button"
              className="btn-primary"
              onClick={() => {
                const name = loginName.trim();
                if (!name) {
                  showToast("Please enter your name to continue");
                  return;
                }
                setUser({ name, neighbourhood: loginArea, dna: null });
              }}
            >
              <FlameIcon size={19} /> Enter Fudizz
            </button>
            <p className="demo-note">
              First version demo: your details stay only on this device. Free Google
              login with Supabase comes next.
            </p>
          </div>

          <div className="landing-points">
            <div className="landing-point">
              <div className="landing-point-icon">🍗</div>
              <div>
                <strong>Dish-first discovery</strong>
                <span>Madurai kari dosa, Chettinad chicken fry — dishes, not just hotels.</span>
              </div>
            </div>
            <div className="landing-point">
              <div className="landing-point-icon">🎯</div>
              <div>
                <strong>Your Food DNA</strong>
                <span>Spice, texture and cuisine preferences shape your feed.</span>
              </div>
            </div>
            <div className="landing-point">
              <div className="landing-point-icon">👥</div>
              <div>
                <strong>Food-loving people</strong>
                <span>Follow people whose taste you trust. Ask, compare, decide together.</span>
              </div>
            </div>
          </div>
        </div>
        {toast && <div className="toast">{toast}</div>}
      </div>
    );
  }

  if (!user.dna || editingTaste) {
    return (
      <div className="app-shell">
        <header className="topbar">
          <div className="brand-mark">
            <FlameIcon size={21} />
          </div>
          <div>
            <div className="brand-name">Fudizz</div>
            <div className="brand-tag">Your Food DNA</div>
          </div>
          {editingTaste && (
            <button
              type="button"
              className="topbar-right"
              onClick={() => setEditingTaste(false)}
            >
              Cancel
            </button>
          )}
        </header>
        <Onboarding
          user={user}
          editing={editingTaste}
          onDone={(dna, neighbourhood) => {
            setUser({ ...user, dna, neighbourhood });
            setEditingTaste(false);
            setCArea(neighbourhood);
            showToast("Taste card saved. Your feed is ready!");
          }}
        />
        {toast && <div className="toast">{toast}</div>}
      </div>
    );
  }

  const savedPosts = allPosts.filter((p) => saves[p.id]);
  const myOwnPosts = myPosts.filter((p) => !reported.includes(p.id));
  const activeCommunity = COMMUNITIES.find((c) => c.id === communityFilter);

  return (
    <div className="app-shell">
      <header className="topbar">
        <div className="brand-mark">
          <FlameIcon size={21} />
        </div>
        <div>
          <div className="brand-name">Fudizz</div>
          <div className="brand-tag">Eat · Explore · Connect</div>
        </div>
        <span className="topbar-right">
          <PinIcon size={14} /> {user.neighbourhood}
        </span>
      </header>

      <main className="main">
        {view === "home" && (
          <>
            <div className="feed-head">
              <h2 className="greeting">Hungry, {user.name.split(" ")[0]}?</h2>
              <p className="greeting-sub">
                <PinIcon size={14} /> Dishes from {user.neighbourhood} food lovers, matched
                to your taste
              </p>
            </div>

            {communityFilter && activeCommunity && (
              <div className="filter-banner">
                <span>
                  {activeCommunity.emoji} {activeCommunity.name}
                </span>
                <button type="button" onClick={() => setCommunityFilter(null)}>
                  Show all
                </button>
              </div>
            )}

            {feedPosts.length === 0 ? (
              <div className="empty-state">
                No posts here yet. Be the first to share a dish experience!
              </div>
            ) : (
              <div className="feed-list">{feedPosts.map(renderPost)}</div>
            )}
          </>
        )}

        {view === "explore" && (
          <>
            <h2 className="section-title">Explore dishes</h2>
            <p className="section-sub">Search by dish, place, cuisine or neighbourhood.</p>

            <div className="search-wrap">
              <SearchIcon size={19} />
              <input
                className="search-input"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Try: biryani, kari dosa, Porur…"
                aria-label="Search dishes"
              />
            </div>

            <div className="chip-row">
              {["All areas", ...NEIGHBOURHOODS].map((n) => (
                <button
                  key={n}
                  type="button"
                  className={areaFilter === n ? "select-chip selected" : "select-chip"}
                  onClick={() => setAreaFilter(n)}
                >
                  {n}
                </button>
              ))}
            </div>

            <p className="results-count">
              {explorePosts.length} {explorePosts.length === 1 ? "post" : "posts"} found
            </p>

            {explorePosts.length === 0 ? (
              <div className="empty-state">
                Nothing found for this search. Try another dish or area.
              </div>
            ) : (
              <div className="feed-list">{explorePosts.map(renderPost)}</div>
            )}
          </>
        )}

        {view === "create" && (
          <>
            <h2 className="section-title">Share a dish experience</h2>
            <p className="section-sub">
              One dish. Honest taste. Two minutes. Your post helps the next food lover
              decide.
            </p>

            <div className="form-card">
              <h3>1 · Dish and place</h3>

              <div className="field">
                <label htmlFor="c-photo">Photo (optional but loved)</label>
                {cPhoto ? (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img src={cPhoto} alt="Your dish" className="photo-preview" />
                ) : (
                  <label htmlFor="c-photo-input" className="photo-drop">
                    📷 Tap to add a dish photo
                  </label>
                )}
                <input
                  id="c-photo-input"
                  type="file"
                  accept="image/*"
                  className="hidden-input"
                  onChange={handlePhoto}
                />
                {cPhoto && (
                  <button
                    type="button"
                    className="btn-ghost"
                    style={{ marginTop: 8 }}
                    onClick={() => setCPhoto(null)}
                  >
                    Remove photo
                  </button>
                )}
              </div>

              <div className="field">
                <label htmlFor="c-dish">Dish name *</label>
                <input
                  id="c-dish"
                  className="text-input"
                  value={cDish}
                  onChange={(e) => setCDish(e.target.value)}
                  placeholder="e.g. Madurai Kari Dosa"
                />
              </div>

              <div className="field">
                <label htmlFor="c-place">Place name *</label>
                <input
                  id="c-place"
                  className="text-input"
                  value={cPlace}
                  onChange={(e) => setCPlace(e.target.value)}
                  placeholder="e.g. Kari Kadai"
                />
              </div>

              <div className="form-grid-2">
                <div className="field">
                  <label htmlFor="c-area">Neighbourhood</label>
                  <select
                    id="c-area"
                    className="select-input"
                    value={cArea}
                    onChange={(e) => setCArea(e.target.value)}
                  >
                    {NEIGHBOURHOODS.map((n) => (
                      <option key={n}>{n}</option>
                    ))}
                  </select>
                </div>
                <div className="field">
                  <label htmlFor="c-cuisine">Cuisine</label>
                  <select
                    id="c-cuisine"
                    className="select-input"
                    value={cCuisine}
                    onChange={(e) => setCCuisine(e.target.value)}
                  >
                    {CUISINES.map((c) => (
                      <option key={c}>{c}</option>
                    ))}
                  </select>
                </div>
              </div>

              <div className="field">
                <label htmlFor="c-community">Share in community</label>
                <select
                  id="c-community"
                  className="select-input"
                  value={cCommunity}
                  onChange={(e) => setCCommunity(e.target.value)}
                >
                  {COMMUNITIES.map((c) => (
                    <option key={c.id} value={c.id}>
                      {c.name}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            <div className="form-card">
              <h3>2 · How did it taste? (Dish DNA)</h3>

              <div className="field">
                <span className="field-label">Spice level</span>
                <SegRow
                  options={[1, 2, 3, 4, 5].map((n) => ({
                    value: n,
                    label: `${n} · ${SPICE_LABELS[n - 1].split(" ")[0]}`,
                  }))}
                  value={cSpice}
                  onChange={setCSpice}
                />
              </div>

              <div className="field">
                <span className="field-label">Texture</span>
                <Chips
                  options={TEXTURES}
                  selected={cTextures}
                  onToggle={(v) => toggleChip(cTextures, setCTTextures, v)}
                />
              </div>

              <div className="field">
                <span className="field-label">Flavour notes</span>
                <Chips
                  options={FLAVOURS}
                  selected={cFlavours}
                  onToggle={(v) => toggleChip(cFlavours, setCFlavours, v)}
                />
              </div>

              <div className="form-grid-2">
                <div className="field">
                  <label htmlFor="c-price">Price range</label>
                  <select
                    id="c-price"
                    className="select-input"
                    value={cPrice}
                    onChange={(e) => setCPrice(e.target.value)}
                  >
                    <option>Under ₹120</option>
                    <option>₹120–180</option>
                    <option>₹180–280</option>
                    <option>₹280–400</option>
                    <option>₹400+</option>
                  </select>
                </div>
                <div className="field">
                  <label htmlFor="c-portion">Portion</label>
                  <input
                    id="c-portion"
                    className="text-input"
                    value={cPortion}
                    onChange={(e) => setCPortion(e.target.value)}
                    placeholder="e.g. Large, fills one person"
                  />
                </div>
              </div>

              <div className="field">
                <span className="field-label">Would you order it again?</span>
                <SegRow
                  options={[
                    { value: "yes", label: "Yes, definitely" },
                    { value: "no", label: "Not for me" },
                  ]}
                  value={cAgain ? "yes" : "no"}
                  onChange={(v) => setCAgain(v === "yes")}
                />
              </div>
            </div>

            <div className="form-card">
              <h3>3 · Your honest verdict</h3>
              <div className="field">
                <label htmlFor="c-liked">What did you like?</label>
                <textarea
                  id="c-liked"
                  className="textarea-input"
                  value={cLiked}
                  onChange={(e) => setCLiked(e.target.value)}
                  placeholder="Flavour, texture, freshness… tell it like a friend would."
                />
              </div>
              <div className="field">
                <label htmlFor="c-change">What would you change? (optional)</label>
                <textarea
                  id="c-change"
                  className="textarea-input"
                  value={cChange}
                  onChange={(e) => setCChange(e.target.value)}
                  placeholder="Salt, price, waiting time… honest helps everyone."
                />
              </div>
            </div>

            <button type="button" className="btn-primary" onClick={submitPost}>
              <CheckIcon size={19} /> Post my experience
            </button>
            <p className="demo-note">
              Demo version: posts are saved on this device. Cloud saving with Supabase
              comes with your free account setup.
            </p>
          </>
        )}

        {view === "circles" && (
          <>
            <h2 className="section-title">Food communities</h2>
            <p className="section-sub">
              Five focused Chennai communities to start. Join the ones you love.
            </p>

            {COMMUNITIES.map((c) => {
              const count = allPosts.filter((p) => p.community === c.id).length;
              const isJoined = joined.includes(c.id);
              return (
                <div className="community-card" key={c.id}>
                  <div className="community-banner" style={{ backgroundColor: c.tint }}>
                    <div className="community-emoji" style={{ backgroundColor: "#ffffff" }}>
                      {c.emoji}
                    </div>
                    <div>
                      <div className="community-name">{c.name}</div>
                      <div className="community-desc">{c.description}</div>
                    </div>
                  </div>
                  <div className="community-body">
                    <p className="community-meta">
                      {c.members.toLocaleString("en-IN")} members · {count}{" "}
                      {count === 1 ? "post" : "posts"} in feed
                    </p>
                    <div className="community-actions">
                      <button
                        type="button"
                        className={isJoined ? "join-btn joined" : "join-btn"}
                        onClick={() => {
                          toggleList(joined, setJoined, c.id);
                          showToast(
                            isJoined
                              ? `Left ${c.name}`
                              : `Joined ${c.name}. Welcome, food lover!`,
                          );
                        }}
                      >
                        {isJoined ? "✓ Joined" : "Join community"}
                      </button>
                      <button
                        type="button"
                        className="view-btn"
                        onClick={() => {
                          setCommunityFilter(c.id);
                          setView("home");
                        }}
                      >
                        View posts
                      </button>
                    </div>
                  </div>
                </div>
              );
            })}
          </>
        )}

        {view === "profile" && (
          <>
            <div className="profile-card">
              <div className="profile-top">
                <div className="profile-avatar">{user.name.charAt(0).toUpperCase()}</div>
                <div>
                  <h2 className="section-title" style={{ marginBottom: 0 }}>
                    {user.name}
                  </h2>
                  <p className="greeting-sub">
                    {myHandle} · <PinIcon size={13} /> {user.neighbourhood}
                  </p>
                </div>
              </div>

              <div className="stats-row">
                <div className="stat-box">
                  <div className="stat-num">{myOwnPosts.length}</div>
                  <div className="stat-label">My posts</div>
                </div>
                <div className="stat-box">
                  <div className="stat-num">{savedPosts.length}</div>
                  <div className="stat-label">Want to Try</div>
                </div>
                <div className="stat-box">
                  <div className="stat-num">{follows.length}</div>
                  <div className="stat-label">Following</div>
                </div>
              </div>
            </div>

            {user.dna && (
              <div className="dna-summary-card">
                <h4>Your Food DNA</h4>
                <div className="dna-row" style={{ marginBottom: 12 }}>
                  <span className="dna-chip spice">
                    Spice {user.dna.spice}/5 · {SPICE_LABELS[user.dna.spice - 1]}
                  </span>
                  <span className="dna-chip">{user.dna.diet}</span>
                  <span className="dna-chip">Budget {user.dna.budget}</span>
                  {user.dna.textures.map((t) => (
                    <span className="dna-chip" key={t}>
                      {t}
                    </span>
                  ))}
                  {user.dna.cuisines.map((c) => (
                    <span className="dna-chip soft" key={c}>
                      {c}
                    </span>
                  ))}
                </div>
                <button
                  type="button"
                  className="btn-ghost"
                  onClick={() => setEditingTaste(true)}
                >
                  Edit my taste
                </button>
              </div>
            )}

            <h3 className="section-title" style={{ fontSize: 17, marginTop: 22 }}>
              Want to Try list
            </h3>
            <p className="section-sub">
              Mark dishes as you explore Chennai's food.
            </p>

            {savedPosts.length === 0 ? (
              <div className="empty-state">
                Nothing saved yet. Tap “Want to Try” on any dish post.
              </div>
            ) : (
              savedPosts.map((p) => (
                <div className="wanttry-item" key={p.id}>
                  <div className="wanttry-emoji" style={{ backgroundColor: p.tint }}>
                    {p.emoji}
                  </div>
                  <div className="wanttry-main">
                    <div className="wanttry-dish">{p.dish}</div>
                    <div className="wanttry-place">
                      {p.place} · {p.neighbourhood}
                    </div>
                    <div className="status-row">
                      {(["saved", "tried", "notforme"] as SaveStatus[]).map((s) => (
                        <button
                          key={s}
                          type="button"
                          className={
                            saves[p.id] === s
                              ? s === "tried"
                                ? "on-tried"
                                : "on-saved"
                              : ""
                          }
                          onClick={() =>
                            setSaves((prev) => ({ ...prev, [p.id]: s }))
                          }
                        >
                          {s === "saved" ? "Saved" : s === "tried" ? "Tried ✓" : "Not for me"}
                        </button>
                      ))}
                    </div>
                  </div>
                  <button
                    type="button"
                    className="action-btn"
                    onClick={() => handleSave(p.id)}
                    aria-label="Remove from Want to Try"
                  >
                    <BookmarkIcon size={18} filled />
                  </button>
                </div>
              ))
            )}

            <h3 className="section-title" style={{ fontSize: 17, marginTop: 24 }}>
              My dish experiences
            </h3>
            <p className="section-sub">Posts you shared with the community.</p>

            {myOwnPosts.length === 0 ? (
              <div className="empty-state">
                No posts yet. Tap the + button and share your first dish!
              </div>
            ) : (
              <div className="feed-list">{myOwnPosts.map(renderPost)}</div>
            )}

            <button
              type="button"
              className="danger-btn"
              onClick={() => {
                resetDemo();
                showToast("Demo data cleared. Start fresh anytime.");
              }}
            >
              Clear my demo data & logout
            </button>
          </>
        )}
      </main>

      <nav className="bottom-nav" aria-label="Main navigation">
        <button
          type="button"
          className={view === "home" ? "nav-item active" : "nav-item"}
          onClick={() => setView("home")}
        >
          <HomeIcon size={23} /> Home
        </button>
        <button
          type="button"
          className={view === "explore" ? "nav-item active" : "nav-item"}
          onClick={() => setView("explore")}
        >
          <SearchIcon size={23} /> Explore
        </button>
        <button
          type="button"
          className={
            view === "create" ? "nav-item create-nav active" : "nav-item create-nav"
          }
          onClick={() => {
            setCArea(user.neighbourhood);
            setView("create");
          }}
        >
          <PlusIcon size={27} /> Post
        </button>
        <button
          type="button"
          className={view === "circles" ? "nav-item active" : "nav-item"}
          onClick={() => setView("circles")}
        >
          <UsersIcon size={23} /> Circles
        </button>
        <button
          type="button"
          className={view === "profile" ? "nav-item active" : "nav-item"}
          onClick={() => setView("profile")}
        >
          <UserIcon size={23} /> Profile
        </button>
      </nav>

      {toast && <div className="toast">{toast}</div>}
    </div>
  );
}
