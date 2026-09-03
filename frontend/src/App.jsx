import { useState, useEffect } from "react";
import logo from "./assets/logo.png"; 
import {
  Home,
  Bookmark,
  Share2,
  ExternalLink,
  TrendingUp,
  Bot,
  Flame,
  Star,
} from "lucide-react";


const NAV_ITEMS = [
  { icon: Home, label: "Home" },
  // { icon: Search, label: "Explore" },
  { icon: Bookmark, label: "Saved" },
];

const FEED_TABS = [
  "For You",
  "Following",
  "AI",
  "ML",
  "Cloud",
  "Cybersecurity",
  "Open Source",
  "Software Engineering",
  "Hardware",
  "Startups",
];

// ─────────────────────────────────────────────────
//  UTILITY
// ─────────────────────────────────────────────────

// ─────────────────────────────────────────────────
//  SUB-COMPONENTS
// ─────────────────────────────────────────────────

function Avatar({ initials, gradient, size = "sm" }) {
  const sz =
    size === "lg"
      ? "w-11 h-11 text-sm"
      : size === "md"
      ? "w-10 h-10 text-xs"
      : "w-8 h-8 text-xs";
  return (
    <div
      className={`${sz} rounded-full bg-gradient-to-br ${gradient} flex items-center justify-center font-black text-white flex-shrink-0 select-none`}
    >
      {initials}
    </div>
  );
}

function TagPill({ tag }) {

  return (

    <span
      className={`inline-flex items-center gap-0.5 text-[10px] font-bold px-2 py-0.5 rounded-full border tracking-wide ${getTagColor(tag)}`}
    >
      #{tag}
    </span>

  );

}

function BreakingBadge() {
  return (
    <span className="bg-red-500/15 text-red-400 border border-red-500/30 text-[9px] font-black px-1.5 py-0.5 rounded-full tracking-widest uppercase">
      BREAKING
    </span>
  );
}

function TrendingBadge() {
  return (
    <span className="bg-amber-500/15 text-amber-400 border border-amber-500/30 text-[9px] font-black px-1.5 py-0.5 rounded-full tracking-widest uppercase flex items-center gap-0.5">
      <Flame size={8} /> HOT
    </span>
  );
}

// ─────────────────────────────────────────────────
//  LEFT SIDEBAR
// ─────────────────────────────────────────────────

function LeftSidebar({ activeNav, setActiveNav }) {
  return (
    <aside className="w-[64px] xl:w-[220px] flex-shrink-0 border-r border-zinc-800/50 flex flex-col h-screen">
      {/* Logo */}
      <div className="px-2 xl:px-3 pt-4 mb-6 flex items-center gap-3">
        
        <div
          className="
            w-9 h-9
            flex items-center justify-center
            rounded-l
            bg-zinc-900
            border border-zinc-700/80
            shadow-sm
            p-0.5
            overflow-hidden
          "
        >
          <img
            src={logo}
            alt="SIGNAL Logo"
            className="w-full h-full object-contain"
          />
        </div>

        <div className="hidden xl:block">
          <p className="text-[16px] font-black tracking-tight text-white leading-none">SIGNAL</p>
          <p className="text-[9px] text-zinc-500 font-semibold tracking-widest uppercase">For Curious Minds</p>
        </div>
      </div>

      {/* Nav */}
      <nav className="flex-1 space-y-0.5">
        {NAV_ITEMS.map(({ icon: Icon, label }) => {
          const active = activeNav === label;
          return (
            <button
              key={label}
              onClick={() => setActiveNav(label)}
              className={`cursor-pointer w-full flex items-center gap-3.5 px-2 xl:px-3 py-2.5 rounded-xl transition-all group text-left
                ${active
                  ? "bg-emerald-500/10 text-white"
                  : "text-zinc-400 hover:text-white hover:bg-white/[0.04]"}`}
            >
              <Icon
                size={20}
                className={`flex-shrink-0 ${
                  active ? "text-emerald-400" : "group-hover:text-emerald-400 transition-colors"
                }`}
              />
              <span className="hidden xl:block text-[14px] font-semibold">{label}</span>
              {label === "Alerts" && (
                <span className="hidden xl:flex ml-auto w-4 h-4 bg-emerald-500 rounded-full text-[9px] text-white font-black items-center justify-center">
                  3
                </span>
              )}
            </button>
          );
        })}
      </nav>
    </aside>
  );
}

//------------------------------------------------------
function getSourceGradient(source) {

  const gradients = [
    "from-violet-500 to-indigo-600",
    "from-emerald-500 to-green-600",
    "from-blue-500 to-cyan-600",
    "from-red-500 to-orange-500",
    "from-pink-500 to-rose-600",
    "from-amber-500 to-yellow-600",
    "from-sky-500 to-blue-600",
    "from-teal-500 to-emerald-600",
  ];

  let hash = 0;

  for (let i = 0; i < source.length; i++) {
    hash += source.charCodeAt(i);
  }

  return gradients[hash % gradients.length];
}

function getTagColor(tag) {

  const fixedColors = {

      AI: "bg-violet-500/20 text-violet-300 border-violet-500/30",

      ML: "bg-indigo-500/20 text-indigo-300 border-indigo-500/30",

      Cloud: "bg-sky-500/20 text-sky-300 border-sky-500/30",

      "Open Source":
          "bg-emerald-500/20 text-emerald-300 border-emerald-500/30",

      Cybersecurity:
          "bg-red-500/20 text-red-300 border-red-500/30",

      Startups:
          "bg-amber-500/20 text-amber-300 border-amber-500/30",

      Hardware:
          "bg-orange-500/20 text-orange-300 border-orange-500/30",

      MLOps:
          "bg-pink-500/20 text-pink-300 border-pink-500/30",

      "Dev Tools":
          "bg-teal-500/20 text-teal-300 border-teal-500/30",

      WebAssembly:
          "bg-blue-500/20 text-blue-300 border-blue-500/30",

  };

  if (fixedColors[tag]) {
      return fixedColors[tag];
  }

  const colors = [

    "bg-violet-500/20 text-violet-300 border-violet-500/30",

    "bg-sky-500/20 text-sky-300 border-sky-500/30",

    "bg-emerald-500/20 text-emerald-300 border-emerald-500/30",

    "bg-amber-500/20 text-amber-300 border-amber-500/30",

    "bg-red-500/20 text-red-300 border-red-500/30",

    "bg-cyan-500/20 text-cyan-300 border-cyan-500/30",

    "bg-pink-500/20 text-pink-300 border-pink-500/30",

    "bg-indigo-500/20 text-indigo-300 border-indigo-500/30",

    "bg-orange-500/20 text-orange-300 border-orange-500/30",

    "bg-teal-500/20 text-teal-300 border-teal-500/30",

  ];

  let hash = 0;

  for (let i = 0; i < tag.length; i++) {
    hash += tag.charCodeAt(i);
  }

  return colors[hash % colors.length];
}

//-------------------------------------------------------

// ─────────────────────────────────────────────────
//  NEWS CARD
// ─────────────────────────────────────────────────

function NewsCard({
  article,
  onClick,
  savedArticles,
  setSavedArticles,
}) 
{
  
  const bookmarked = savedArticles.some(
    (savedArticle) => savedArticle.title === article.title
  );

  const toggleBookmark = (e) => {
    e.stopPropagation();

    if (bookmarked) {
      setSavedArticles(
        savedArticles.filter(
          (savedArticle) => savedArticle.title !== article.title
        )
      );
    } else {
      setSavedArticles([...savedArticles, article]);
    }
  };

  const sourceInitials = article.source
    ?.split(" ")
    .map((word) => word[0])
    .join("")
    .substring(0, 2)
    .toUpperCase();

  return (
      <article
        onClick={onClick}
        className="border-b border-zinc-800/50 px-4 py-4 hover:bg-white/[0.015] transition-colors cursor-pointer group"
      >
      <div className="flex gap-3">
        <Avatar
          initials={sourceInitials}
          gradient={getSourceGradient(article.source)}
          size="md"
        />

        <div className="flex-1 min-w-0">
          {/* Meta row */}
          <div className="flex items-center justify-between mb-1.5 gap-2">
            <div className="flex items-center flex-wrap gap-x-1.5 gap-y-1">
              <span className="text-[14px] font-bold text-white">{article.source}</span>

              <span className="text-[11px] text-zinc-500">
                •{" "}
                {article.publishedAt
                  ? new Date(article.publishedAt).toLocaleDateString("en-GB", {
                      day: "numeric",
                      month: "short",
                      year: "numeric",
                    })
                  : ""}
              </span>
              
            </div>
            
          </div>

          {/* Title */}
          <h3 className="text-[14px] font-bold text-white leading-snug mb-2 group-hover:text-emerald-200 transition-colors">
            {article.title}
          </h3>

          {/* Description */}
          <p className="text-[12px] text-zinc-400 leading-relaxed mb-3 line-clamp-2">
            {article.description}
          </p>

          {/* Tags + read time */}
          <div className="flex flex-wrap items-center gap-1.5 mb-3">
            {Array.isArray(article.tags) &&
              article.tags.slice(0, 3).map((tag) => (
                <TagPill
                  key={tag}
                  tag={tag}
                />
            ))}
          </div>

          {/* Actions */}
          <div className="flex items-center">
            <div className="flex items-center gap-6">

              {/* Share */}
              <button
                onClick={(e) => {
                  e.stopPropagation();

                  if (navigator.share) {
                    navigator.share({
                      title: article.title,
                      url: article.link,
                    });
                  } else {
                    navigator.clipboard.writeText(article.link);
                    alert("Article link copied to clipboard!");
                  }
                }}
                className="cursor-pointer relative group/share text-zinc-600 hover:text-sky-400 transition-colors"
              >
                <Share2 size={15} />

                <span
                  className="
                    absolute
                    -top-10
                    left-1/2
                    -translate-x-1/2
                    whitespace-nowrap
                    rounded-md
                    bg-zinc-700
                    px-2
                    py-1
                    text-[11px]
                    text-white
                    opacity-0
                    group-hover/share:opacity-100
                    transition-opacity
                    pointer-events-none
                  "
                >
                  Share
                </span>

              </button>

              {/* Bookmark */}
              <button
                onClick={toggleBookmark}
                className={`cursor-pointer relative group/bookmark transition-colors ${
                  bookmarked
                    ? "text-violet-400"
                    : "text-zinc-600 hover:text-violet-400"
                }`}
              >
                <Bookmark
                  size={15}
                  className={bookmarked ? "fill-violet-400" : ""}
                />

                <span
                  className="
                    absolute
                    -top-10
                    left-1/2
                    -translate-x-1/2
                    whitespace-nowrap
                    rounded-md
                    bg-zinc-700
                    px-2
                    py-1
                    text-[11px]
                    text-white
                    opacity-0
                    group-hover/bookmark:opacity-100
                    transition-opacity
                    pointer-events-none
                  "
                >
                  Bookmark
                </span>

              </button>

              {/* Source */}
              <button
                onClick={(e) => {
                  e.stopPropagation();
                  window.open(article.link, "_blank");
                }}
                className="
                  relative
                  group/source
                  cursor-pointer
                  inline-flex
                  items-center
                  gap-1.5
                  text-[12px]
                  font-medium
                  text-zinc-600
                  hover:text-emerald-400
                  transition-colors
                "
              >
                <ExternalLink size={14} />

                <span
                  className="
                    absolute
                    -top-10
                    left-1/2
                    -translate-x-1/2
                    whitespace-nowrap
                    rounded-md
                    bg-zinc-700
                    px-2
                    py-1
                    text-[11px]
                    text-white
                    opacity-0
                    group-hover/source:opacity-100
                    transition-opacity
                    pointer-events-none
                  "
                >
                  Source
                </span>

              </button>
            </div>            
          </div>
        </div>
      </div>
    </article>
  );
}

// ─────────────────────────────────────────────────
//  RECOMMENDED CARD  (ML-powered)
// ─────────────────────────────────────────────────

function RecommendedCard({ article }) {
  const [liked, setLiked] = useState(false);
  const [bookmarked, setBookmarked] = useState(false);

  const scoreColor =
    article.matchScore >= 95
      ? "text-emerald-400 border-emerald-500/30 bg-emerald-500/10"
      : article.matchScore >= 90
      ? "text-violet-300 border-violet-500/30 bg-violet-500/10"
      : "text-sky-300 border-sky-500/30 bg-sky-500/10";

  return (
    <article className="border border-zinc-800/60 rounded-2xl p-4 hover:border-violet-500/25 hover:bg-violet-500/[0.025] transition-all cursor-pointer group">
      {/* Top row: score + timestamp */}
      <div className="flex items-center justify-between mb-3">
        <div
          className={`flex items-center gap-1.5 rounded-full px-2.5 py-1 border text-[11px] font-bold ${scoreColor}`}
        >
          <Bot size={11} />
          {article.matchScore}% match
        </div>
        <span className="text-[11px] text-zinc-600">{article.timestamp}</span>
      </div>

      {/* Source + title */}
      <div className="flex gap-2.5 mb-3">
        <Avatar initials={article.sourceInitials} gradient={article.sourceGradient} size="sm" />
        <div className="min-w-0">
          <p className="text-[11px] font-bold text-zinc-500 mb-0.5">{article.source}</p>
          <h4 className="text-[13px] font-bold text-white leading-snug group-hover:text-emerald-200 transition-colors">
            {article.title}
          </h4>
        </div>
      </div>

      {/* Tags */}
      <div className="flex flex-wrap items-center gap-1.5 mb-3">
        {article.tags.map((tag) => (
          <TagPill key={tag} tag={tag} />
        ))}
        <span className="text-[10px] text-zinc-500 ml-2">
          📖 {article.readTime} read
        </span>
      </div>

      {/* Bottom: reason + actions */}
      <div className="flex items-center justify-between">
        <p className="text-[11px] text-zinc-500 flex items-center gap-1.5">
          <Star size={10} className="text-amber-400 fill-amber-400 flex-shrink-0" />
          {article.matchReason}
        </p>
        <div className="flex items-center gap-3">
          <button
            onClick={(e) => { e.stopPropagation(); setLiked((p) => !p); }}
            className={`transition-colors ${liked ? "text-pink-400" : "text-zinc-600 hover:text-pink-400"}`}
          >
            <Heart size={13} className={liked ? "fill-pink-400" : ""} />
          </button>
          <button
            onClick={(e) => { e.stopPropagation(); setBookmarked((p) => !p); }}
            className={`transition-colors ${bookmarked ? "text-violet-400" : "text-zinc-600 hover:text-violet-400"}`}
          >
            <Bookmark size={13} className={bookmarked ? "fill-violet-400" : ""} />
          </button>
        </div>
      </div>
    </article>
  );
}

// ─────────────────────────────────────────────────
//  MAIN FEED
// ─────────────────────────────────────────────────

function MainFeed({
  selectedArticle,
  setSelectedArticle,
  savedArticles,
  setSavedArticles,
  activeNav,
  articles,
  loading,
  followedTags,
}) {
  const [activeTab, setActiveTab] = useState("For You");

  
  const [searchQuery, setSearchQuery] = useState("");


  if (loading) {
    return (
      <div className="flex-1 flex items-center justify-center text-zinc-400">
        Loading news...
      </div>
    );
  }

  if (selectedArticle) {
  return (
    <ArticleDetail
      article={selectedArticle}
      onBack={() => setSelectedArticle(null)}
      setSelectedArticle={setSelectedArticle}
    />
  );
  }

  const searchedArticles = articles.filter((article) => {

    const query = searchQuery.toLowerCase();

    return (
      article.title?.toLowerCase().includes(query) ||

      article.description?.toLowerCase().includes(query) ||

      article.source?.toLowerCase().includes(query) ||

      article.tags?.some(tag =>
        tag.toLowerCase().includes(query)
      )
    );

  });

  let filteredArticles = [];

  if (activeNav === "Saved") {

    filteredArticles = savedArticles;

  }
  else if (activeTab === "For You") {

    filteredArticles = searchedArticles;

  }
  else if (activeTab === "Following") {

    filteredArticles = searchedArticles.filter((article) =>

      article.tags?.some((tag) =>
        followedTags.includes(tag)
      )

    );

  }
  else {

    filteredArticles = searchedArticles.filter((article) =>

        article.tags?.includes(activeTab)

    );

}

  return (
    <main className="flex-1 min-w-0 border-r border-zinc-800/50 flex flex-col h-screen overflow-hidden">
      {/* Sticky header */}
      <div className="sticky top-0 z-20 bg-[#0a0a0f]/90 backdrop-blur-md border-b border-zinc-800/50">
        <div className="px-4 pt-3 pb-0">

          <div className="flex items-center justify-between mb-3">

            <h1 className="text-[17px] font-black text-white">
              {activeNav === "Saved" ? "Saved Articles" : "Feed"}
            </h1>

            {activeNav === "Home" && (

              <input
                type="text"
                placeholder="Search news..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="
                  cursor-text
                  w-64
                  bg-zinc-900/80
                  border
                  border-zinc-800
                  rounded-2xl
                  px-4
                  py-3
                  text-sm
                  text-zinc-300
                  placeholder:text-zinc-500
                  outline-none
                  focus:border-emerald-500
                  transition-all
                "
              />
            )}
          </div>

          {activeNav === "Home" && (
            <>
              {/* Tabs */}
              <div className="flex gap-0 overflow-x-auto" style={{ scrollbarWidth: "none" }}>
                {FEED_TABS.map((tab) => (
                  <button
                    key={tab}
                    onClick={() => setActiveTab(tab)}
                    className={`cursor-pointer flex-shrink-0 px-3 pb-3 pt-1 text-[12px] font-bold border-b-2 transition-all
                      ${activeTab === tab
                        ? "border-emerald-500 text-white"
                        : "border-transparent text-zinc-500 hover:text-zinc-300 hover:border-zinc-700"}`}
                  >
                    {tab}
                  </button>
                ))}
              </div>
            </>
          )}
        </div>
      </div>

      {/* Article feed */}
      <div className="flex-1 overflow-y-auto">
        {filteredArticles.length > 0 ? (
          filteredArticles.map((article, index) => (
            <NewsCard
              key={index}
              article={article}
              onClick={() => setSelectedArticle(article)}
              savedArticles={savedArticles}
              setSavedArticles={setSavedArticles}
            />
          ))
        ) : (
          <div className="flex flex-col items-center justify-center py-24 text-center">
            <h3 className="text-white font-bold text-lg mb-2">
              {activeNav === "Saved"
                ? "No saved articles yet"
                : "No articles yet"}
            </h3>

            <p className="text-zinc-500 text-sm">
              {activeNav === "Saved"
                ? "Articles you bookmark will appear here."
                : "Relevant articles will appear here as new content is indexed."}
            </p>
          </div>
        )}

        {/* ── ML Recommended Section ── */}
      </div>
    </main>
  );
}

// ─────────────────────────────────────────────────
//  RIGHT SIDEBAR
// ─────────────────────────────────────────────────

function TrendingItem({ item }) {
  return (
    <div className="px-4 py-2.5 hover:bg-white/[0.03] cursor-default transition-colors group">
      <div className="flex items-center justify-between gap-3">
        <div className="flex-1 min-w-0">
          <p className="text-[11px] text-zinc-300 font-medium mb-1 truncate">{item.category}</p>
          <div className="flex items-center gap-1.5">
            <span className="text-[13px] font-bold text-white group-hover:text-emerald-300 transition-colors truncate">
              #{item.tag}
            </span>
            {item.hot && <Flame size={11} className="text-orange-400 flex-shrink-0 fill-orange-400" />}
          </div>
          <p className="text-[11px] text-zinc-400 mt-1">Appears in {item.posts}</p>
        </div>
        <span className="text-[11px] text-zinc-500 font-bold flex-shrink-0">#{item.rank}</span>
      </div>
    </div>
  );
}

function RightSidebar({
    trendingTopics,
    followedTags,
    setFollowedTags,
}) {


  function toggleFollow(tag) {

    if (followedTags.includes(tag)) {

      setFollowedTags(
        followedTags.filter((t) => t !== tag)
      );

    } else {

      setFollowedTags([
        ...followedTags,
        tag,
      ]);

    }

  }

  const affinityTags = [
    { label: "AI", color: "bg-violet-500/20 text-violet-300 border-violet-500/30" },
    { label: "ML", color: "bg-indigo-500/20 text-indigo-300 border-indigo-500/30" },
    { label: "Startups", color: "bg-amber-500/20 text-amber-300 border-amber-500/30" },
    { label: "Cloud", color: "bg-sky-500/20 text-sky-300 border-sky-500/30" },
    { label: "Open Source", color: "bg-emerald-500/20 text-emerald-300 border-emerald-500/30" },
    { label: "Cybersecurity", color: "bg-red-500/20 text-red-300 border-red-500/30" },
    { label: "Software Engineering", color: "bg-cyan-500/20 text-cyan-300 border-cyan-500/30" },
    { label: "Hardware", color: "bg-orange-500/20 text-orange-300 border-orange-500/30" },
  ];

  return (
    <aside className="w-[280px] flex-shrink-0 h-screen overflow-y-auto px-3 py-4 space-y-4"
      style={{ scrollbarWidth: "none" }}>

      {/* Trending Topics */}
      <div className="bg-zinc-900/60 border border-zinc-700/70 rounded-2xl overflow-hidden">
        <div className="px-4 pt-3.5 pb-2.5 border-b border-zinc-800/40 flex items-center gap-2">
          <TrendingUp size={13} className="text-emerald-400" />
          <h3 className="text-[13px] font-black text-white">Trending in Tech</h3>
        </div>
        <div className="divide-y divide-zinc-800/40">
          {trendingTopics.map((item) => (
            <TrendingItem key={item.tag} item={item} />
          ))}
        </div>
        
      </div>

      {/* Topics you follow */}
      <div className="bg-zinc-900/60 border border-zinc-700/70 rounded-2xl p-4">
        <h3 className="text-[13px] font-black text-white mb-3">Your Interests</h3>
        <p className="text-[11px] text-zinc-400 mb-4 leading-relaxed">
            Click topics to personalize your feed.
        </p>
        <div className="flex flex-wrap gap-2">
          {affinityTags.map(({ label, color }) => (
            <button
              key={label}
              onClick={() => toggleFollow(label)}
              className={`
                cursor-pointer
                text-[11px]
                font-semibold
                px-2
                py-1
                rounded-full
                border
                transition-all
                duration-200

                ${
                  followedTags.includes(label)
                    ? color
                    : "bg-zinc-800/80 text-zinc-300 border-zinc-700 hover:bg-zinc-700 hover:text-white"
                }
              `}
            >
              {followedTags.includes(label) ? "✓ " : "+"}
              {label}
            </button>
          ))}
        </div>
      </div>

      {/* Footer */}
      <div className="px-1 pb-4">
        <p className="text-[11px] text-zinc-500 leading-relaxed">
          Discover · Read · Stay relevant
        </p>
      </div>
    </aside>
  );
}

function ArticleDetail({ article, onBack, setSelectedArticle }) {
  const [recommendations, setRecommendations] =
    useState([]);

  const [loadingRecommendations,
        setLoadingRecommendations] =
    useState(true);

    useEffect(() => {
      fetch(
        `http://127.0.0.1:8000/recommendations?title=${encodeURIComponent(article.title)}`
      )
        .then((response) => response.json())

        .then((data) => {

          setRecommendations(data);
          setLoadingRecommendations(false);
        })
        
        .catch((error) => {
          console.error(error);
          setLoadingRecommendations(false);
        });

    }, [article.title]);

  return (
    <div className="flex-1 overflow-y-auto">
      {/* Header */}
      <div className="sticky top-0 z-20 bg-[#0a0a0f]/95 backdrop-blur-md border-b border-zinc-800 px-4 py-3">
        <button
          onClick={onBack}
          className="cursor-pointer text-sm font-semibold text-emerald-400 hover:text-emerald-300"
        >
          ← Back
        </button>
      </div>

      {/* Content */}
      <div className="max-w-4xl px-6 py-6">
        <div className="flex items-center gap-4 mb-6">

          <div
            className={`w-14 h-14 rounded-full bg-gradient-to-br ${getSourceGradient(
              article.source
            )} flex items-center justify-center text-white font-black text-xl`}
          >
            {article.source?.charAt(0).toUpperCase()}
          </div>

          <div>

            <p className="text-white font-bold text-lg">
              {article.source}
            </p>

            <p className="text-zinc-500 text-sm">
              {article.publishedAt
                ? new Date(article.publishedAt).toLocaleDateString("en-GB", {
                    day: "numeric",
                    month: "short",
                    year: "numeric",
                  })
                : "Latest Technology News"}
            </p>

          </div>

        </div>

        <h1 className="text-2xl font-black text-white leading-tight mb-6">
          {article.title}
        </h1>

{/* ------------------------------------------------------ */}
        <div className="flex flex-wrap gap-2 mb-6">

          {article.tags?.map((tag) => (

            <TagPill
              key={tag}
              tag={tag}
            />

          ))}

        </div>
{/* ---------------------------------------------------------- */}
        <div className="mb-10">

          <h2 className="text-xl font-bold text-white mb-4">
            Article Preview
          </h2>

          <p className="text-zinc-300 leading-8 text-[15px]">
            {article.description}
          </p>

        </div>

        <div className="mb-12">

          <a
            href={article.link}
            target="_blank"
            rel="noopener noreferrer"
            className="
              cursor-pointer
              inline-flex
              items-center
              gap-2
              px-6
              py-3
              rounded-xl
              bg-violet-600
              hover:bg-violet-500
              transition
              font-semibold
              text-white
            "
          >
            Read Original Article →
          </a>

        </div>

        <hr className="border-zinc-800 mb-12" />

        <div className="mt-12">
          <h2 className="text-xl font-bold text-white mb-4">
            Recommended for You
          </h2>

          <div className="space-y-4">

            {loadingRecommendations ? (

              <div className="rounded-xl border border-zinc-800 p-6 text-center">
                <p className="text-zinc-400">
                  Finding similar articles...
                </p>
              </div>

            ) : recommendations.length > 0 ? (

              recommendations.map((item) => (

                <div
                  key={item.title}
                  onClick={() => setSelectedArticle(item)}
                  className="
                    border border-zinc-800
                    rounded-xl
                    p-4
                    cursor-pointer
                    hover:border-emerald-500/40
                    hover:bg-emerald-500/5
                    transition
                  "
                >
                  <h3 className="text-white font-semibold">
                    {item.title}
                  </h3>

                </div>

              ))

            ) : (

              <div className="rounded-xl border border-zinc-800 p-6 text-center">

                <p className="text-zinc-400 font-medium">
                  No similar articles found.
                </p>

                <p className="text-zinc-500 text-sm mt-2">
                  Try exploring another article.
                </p>

              </div>

            )}

          </div>
        </div>

      </div>
    </div>
  );
}

// ─────────────────────────────────────────────────
//  APP ROOT
// ─────────────────────────────────────────────────

export default function App() {
  const [activeNav, setActiveNav] = useState("Home");
  const [selectedArticle, setSelectedArticle] = useState(null);
  const [savedArticles, setSavedArticles] = useState(() => {

    const storedArticles = localStorage.getItem("savedArticles");

    return storedArticles
      ? JSON.parse(storedArticles)
      : [];

  });

  const [followedTags, setFollowedTags] = useState(() => {

    const storedTags = localStorage.getItem("followedTags");

    return storedTags
      ? JSON.parse(storedTags)
      : ["AI", "ML"];

  });

  const [articles, setArticles] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {

      localStorage.setItem(
        "savedArticles",
        JSON.stringify(savedArticles)
      );

    }, [savedArticles]);

    useEffect(() => {

    localStorage.setItem(
      "followedTags",
      JSON.stringify(followedTags)
    );

  }, [followedTags]);

  useEffect(() => {
    fetch("http://127.0.0.1:8000/news")
      .then((response) => response.json())
      .then((data) => {
        setArticles(data);
        setLoading(false);
      })
      .catch((error) => {
        console.error("Error fetching news:", error);
        setLoading(false);
      });
  }, []);

  const tagCounts = {};

  articles.forEach((article) => {

    if (!article.tags) return;

    article.tags.forEach((tag) => {

      if (tagCounts[tag]) {
        tagCounts[tag]++;
      } else {
        tagCounts[tag] = 1;
      }

    });

  });
  const sortedTags = Object.entries(tagCounts);

  sortedTags.sort((a, b) => {

    if (b[1] !== a[1]) {
      return b[1] - a[1];
    }

    return a[0].localeCompare(b[0]);

  });

  const trendingTags = sortedTags.slice(0, 6);
  const trendingTopics = trendingTags.map(([tag, count], index) => ({
    rank: index + 1,
    tag,
    posts: `${count} article${count > 1 ? "s" : ""}`,
  }));


  return (
    <div
      className="h-screen bg-[#0a0a0f] text-white flex overflow-hidden"
      style={{ fontFamily: "-apple-system, BlinkMacSystemFont, 'SF Pro Text', 'Segoe UI', system-ui, sans-serif" }}
    >
      <LeftSidebar activeNav={activeNav} setActiveNav={setActiveNav} />
      <MainFeed
          selectedArticle={selectedArticle}
          setSelectedArticle={setSelectedArticle}
          savedArticles={savedArticles}
          setSavedArticles={setSavedArticles}
          activeNav={activeNav}

          articles={articles}
          loading={loading}
          followedTags={followedTags}
      />
      <RightSidebar
          trendingTopics={trendingTopics}
          followedTags={followedTags}
          setFollowedTags={setFollowedTags}
      />
    </div>
  );
}
