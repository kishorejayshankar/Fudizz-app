"use client";

import { useState } from "react";
import type { DishPost } from "../lib/types";
import { SPICE_LABELS } from "../lib/data";
import {
  BookmarkIcon,
  ChatIcon,
  CheckIcon,
  FlagIcon,
  HeartIcon,
  PinIcon,
} from "./icons";

type Props = {
  post: DishPost;
  liked: boolean;
  saved: boolean;
  following: boolean;
  isMine: boolean;
  matchReason: string | null;
  extraComments: { author: string; text: string }[];
  likeCount: number;
  onLike: (id: string) => void;
  onSave: (id: string) => void;
  onFollow: (handle: string, name: string) => void;
  onComment: (id: string, text: string) => void;
  onReport: (id: string) => void;
};

export default function PostCard({
  post,
  liked,
  saved,
  following,
  isMine,
  matchReason,
  extraComments,
  likeCount,
  onLike,
  onSave,
  onFollow,
  onComment,
  onReport,
}: Props) {
  const [openComments, setOpenComments] = useState(false);
  const [draft, setDraft] = useState("");
  const [imgBroken, setImgBroken] = useState(false);
  const comments = [...post.comments, ...extraComments];
  const showImage = post.image && !imgBroken;

  const submitComment = () => {
    const text = draft.trim();
    if (!text) return;
    onComment(post.id, text);
    setDraft("");
  };

  return (
    <article className="post-card">
      {/* Author row */}
      <div className="post-author">
        <div
          className="avatar"
          style={{ backgroundColor: post.author.color }}
          aria-hidden="true"
        >
          {post.author.name.charAt(0)}
        </div>
        <div className="post-author-main">
          <div className="post-author-name">
            {post.author.name}
            {isMine && <span className="mine-chip">You</span>}
          </div>
          <div className="post-author-sub">
            {post.author.handle} · {post.timeLabel}
          </div>
          <div className="post-author-taste">{post.author.tasteLine}</div>
        </div>
        {!isMine && (
          <button
            type="button"
            className={following ? "follow-btn following" : "follow-btn"}
            onClick={() => onFollow(post.author.handle, post.author.name)}
          >
            {following ? (
              <>
                <CheckIcon size={14} /> Following
              </>
            ) : (
              "Follow"
            )}
          </button>
        )}
      </div>

      {matchReason && <div className="match-chip">Taste match: {matchReason}</div>}

      {post.type === "question" ? (
        <div className="question-box">
          <div className="question-label">Community question</div>
          <p className="question-text">“{post.question}”</p>
          <div className="question-meta">
            <PinIcon size={14} /> {post.place} · {post.neighbourhood}
          </div>
        </div>
      ) : (
        <>
          {/* Dish visual */}
          <div className="dish-visual" style={{ backgroundColor: post.tint }}>
            <span className="dish-emoji" aria-hidden="true">
              {post.emoji}
            </span>
            {showImage && (
              // eslint-disable-next-line @next/next/no-img-element
              <img
                src={post.image}
                alt={post.dish}
                className="dish-photo"
                onError={() => setImgBroken(true)}
              />
            )}
            <span className="dish-price">{post.price}</span>
            {post.again && <span className="again-chip">Would order again</span>}
          </div>

          <h3 className="dish-name">{post.dish}</h3>
          <div className="dish-place">
            <PinIcon size={15} /> {post.place} · {post.neighbourhood} · {post.cuisine}
          </div>

          {/* Dish DNA */}
          <div className="dna-row">
            <span className="dna-chip spice">
              Spice {post.spice}/5 · {SPICE_LABELS[post.spice - 1]}
            </span>
            {post.textures.map((t) => (
              <span className="dna-chip" key={t}>
                {t}
              </span>
            ))}
            {post.flavours.map((f) => (
              <span className="dna-chip soft" key={f}>
                {f}
              </span>
            ))}
          </div>

          {post.portion !== "-" && post.portion && (
            <div className="portion-line">Portion: {post.portion}</div>
          )}

          <div className="verdict">
            <div>
              <span className="verdict-label good">What I liked</span>
              <p>{post.liked}</p>
            </div>
            <div>
              <span className="verdict-label change">What I would change</span>
              <p>{post.change}</p>
            </div>
          </div>
        </>
      )}

      {/* Actions */}
      <div className="post-actions">
        <button
          type="button"
          className={liked ? "action-btn active-like" : "action-btn"}
          onClick={() => onLike(post.id)}
          aria-pressed={liked}
        >
          <HeartIcon size={19} filled={liked} /> {likeCount}
        </button>
        <button
          type="button"
          className="action-btn"
          onClick={() => setOpenComments((v) => !v)}
          aria-expanded={openComments}
        >
          <ChatIcon size={19} /> {comments.length}
        </button>
        <button
          type="button"
          className={saved ? "action-btn active-save" : "action-btn"}
          onClick={() => onSave(post.id)}
          aria-pressed={saved}
        >
          <BookmarkIcon size={19} filled={saved} /> {saved ? "Saved" : "Want to Try"}
        </button>
        {!isMine && (
          <button
            type="button"
            className="action-btn icon-only"
            onClick={() => onReport(post.id)}
            aria-label="Report post"
            title="Report this post"
          >
            <FlagIcon size={17} />
          </button>
        )}
      </div>

      {/* Comments */}
      {openComments && (
        <div className="comments">
          {comments.length === 0 && (
            <p className="no-comments">No comments yet. Be the first to ask something.</p>
          )}
          {comments.map((c, i) => (
            <div className="comment" key={`${post.id}-c-${i}`}>
              <span className="comment-author">{c.author}:</span> {c.text}
            </div>
          ))}
          <div className="comment-form">
            <input
              value={draft}
              onChange={(e) => setDraft(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === "Enter") submitComment();
              }}
              placeholder="Ask about taste, spice, price…"
              aria-label="Write a comment"
            />
            <button type="button" className="comment-send" onClick={submitComment}>
              Post
            </button>
          </div>
        </div>
      )}
    </article>
  );
}
