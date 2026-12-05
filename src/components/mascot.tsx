export function Mascot({ size = 80, mood = "happy" }: { size?: number; mood?: "happy" | "open" }) {
  return (
    <svg width={size} height={size * 1.39} viewBox="-115 -190 230 320" aria-hidden="true" className="shrink-0">
      <g fill="#14713f"><ellipse cx="-30" cy="108" rx="27" ry="15"/><ellipse cx="30" cy="108" rx="27" ry="15"/></g><path d="M-55-10L-105-100Q-100-128-72-112Q-65-145-36-122Q-20-150 0-125Q20-150 36-122Q65-145 72-112Q100-128 105-100L55-10Z" fill="#fff"/><path d="M8-120Q5-190 72-185Q42-165 40-115Z" fill="#f28a2e"/><path d="M-72-12H72C82 65 50 105 0 105S-82 65-72-12Z" fill="#ffd993"/><rect x="-76" y="-28" width="152" height="30" rx="12" fill="#14713f"/><path d="M-12-22L2-22L-5-13L10-13L-10 2L-4-9L-16-9Z" fill="#ffd93d"/><g fill="#ff9b8a"><ellipse cx="-47" cy="52" rx="13" ry="9"/><ellipse cx="47" cy="52" rx="13" ry="9"/></g><path d="M38 44L56 60M56 44L38 60" stroke="#fff" strokeWidth="7" strokeLinecap="round"/>
      {mood === "happy" ? (<path fill="#3b2f2a" d="M-42 34Q-28 8-14 34L-21 35Q-28 22-35 35ZM14 34Q28 8 42 34L35 35Q28 22 21 35Z"/>) : (<g fill="#3b2f2a"><ellipse cx="-27" cy="28" rx="10" ry="14"/><ellipse cx="27" cy="28" rx="10" ry="14"/><circle cx="-23" cy="22" r="4" fill="#fff"/><circle cx="31" cy="22" r="4" fill="#fff"/></g>)}
      <g><path d="M-22 54Q0 94 22 54Z" fill="#3b2f2a"/><path d="M-22 54H22L17 63H-17Z" fill="#fff"/></g>
    </svg>
  );
}
