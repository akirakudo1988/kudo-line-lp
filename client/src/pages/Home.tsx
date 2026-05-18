/**
 * Design: 「未来への加速」ダイナミック・エレクトリック型
 * - 白背景 × LINEグリーン(#06C755) × 深夜ネイビー(#1a1a2e)
 * - スマホ最適化：1行14文字以内ルール厳守、意味の切れ目で改行
 * - フォントサイズは維持
 */

import { useEffect, useRef, useState } from "react";
import {
  Gift,
  CheckCircle2,
  ChevronDown,
  MessageCircle,
  Zap,
  Shield,
  Clock,
  ArrowRight,
  Lock,
  Smartphone,
  BookOpen,
  Image as ImageIcon,
  Share2,
  X,
} from "lucide-react";

const LINE_URL = "https://lwclutd1.autosns.app/line";

const HERO_BG = "https://d2xsxph8kpxj0f.cloudfront.net/310519663115392989/6ECramhDmravxPjJ4RzRxR/hero-bg-RAEkY7nNEWw4NiuaUUwGRA.webp";
const GIFT_IMG = "https://d2xsxph8kpxj0f.cloudfront.net/310519663115392989/6ECramhDmravxPjJ4RzRxR/gift-icon-bg-LmnAUJwWNNypPxCFfSCUJZ.webp";
const PROFILE_IMG = "/akira-profile.png";

// ===== Scroll Reveal Hook =====
function useScrollReveal() {
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("visible");
          }
        });
      },
      { threshold: 0.12, rootMargin: "0px 0px -40px 0px" }
    );
    const els = document.querySelectorAll(".reveal, .reveal-left, .reveal-right");
    els.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);
}

// ===== Count Up Hook =====
function useCountUp(target: number, duration = 1800, start = false) {
  const [count, setCount] = useState(0);
  useEffect(() => {
    if (!start) return;
    let startTime: number | null = null;
    const step = (timestamp: number) => {
      if (!startTime) startTime = timestamp;
      const progress = Math.min((timestamp - startTime) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setCount(Math.floor(eased * target));
      if (progress < 1) requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
  }, [target, duration, start]);
  return count;
}

// ===== LINE CTA Button =====
function LineCTAButton({ size = "md", label = "無料で友だち追加する" }: { size?: "sm" | "md" | "lg"; label?: string }) {
  const sizeClass = {
    sm: "px-5 py-3 text-sm",
    md: "px-6 py-4 text-base",
    lg: "px-6 py-5 text-base",
  }[size];

  return (
    <div className="relative inline-flex w-full max-w-xs mx-auto">
      <a
        href={LINE_URL}
        target="_blank"
        rel="noopener noreferrer"
        className={`btn-line ${sizeClass} w-full`}
        style={{ fontFamily: "'Noto Sans JP', sans-serif" }}
      >
        <span className="pulse-ring" />
        <span className="pulse-ring-2" />
        <svg width="22" height="22" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" className="shrink-0">
          <path d="M12 2C6.48 2 2 6.03 2 11.01c0 3.2 1.85 6.02 4.7 7.73.21.12.28.38.15.59l-.5 1.82c-.07.24.17.45.4.34l2.14-.97c.16-.07.34-.06.5.02.67.27 1.39.44 2.14.5.22.02.44.03.67.03 5.52 0 10-4.03 10-9.01C22 6.03 17.52 2 12 2z" fill="white"/>
          <path d="M8.5 9.75h-.75a.25.25 0 0 0-.25.25v3a.25.25 0 0 0 .25.25h.75a.25.25 0 0 0 .25-.25V10a.25.25 0 0 0-.25-.25zM15.5 9.75h-.75a.25.25 0 0 0-.25.25v1.9l-1.5-2.02a.25.25 0 0 0-.2-.13h-.8a.25.25 0 0 0-.25.25v3a.25.25 0 0 0 .25.25h.75a.25.25 0 0 0 .25-.25v-1.9l1.5 2.02a.25.25 0 0 0 .2.13h.8a.25.25 0 0 0 .25-.25V10a.25.25 0 0 0-.25-.25zM11.25 9.75h-1.5a.25.25 0 0 0-.25.25v3a.25.25 0 0 0 .25.25h1.5a.25.25 0 0 0 .25-.25v-.5a.25.25 0 0 0-.25-.25H10.5v-.5h.75a.25.25 0 0 0 .25-.25v-.5a.25.25 0 0 0-.25-.25H10.5v-.5h.75a.25.25 0 0 0 .25-.25V10a.25.25 0 0 0-.25-.25z" fill="#06C755"/>
        </svg>
        <span className="font-black whitespace-nowrap">{label}</span>
        <ArrowRight size={16} className="shrink-0" />
      </a>
    </div>
  );
}

// ===== Sticky CTA Bar =====
function StickyCTA() {
  const [visible, setVisible] = useState(false);
  useEffect(() => {
    const onScroll = () => setVisible(window.scrollY > 600);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <div className={`sticky-cta ${visible ? "visible" : ""}`}>
      <div
        className="py-3 px-4"
        style={{ background: "rgba(26,26,46,0.97)", backdropFilter: "blur(12px)", borderTop: "1px solid rgba(6,199,85,0.3)" }}
      >
        <div className="max-w-lg mx-auto flex items-center gap-3">
          <div className="flex-1 min-w-0">
            <p className="text-white text-xs font-bold">動画3本＋テンプレ26種類</p>
            <p className="text-xs" style={{ color: "#06C755" }}>完全無料プレゼント中</p>
          </div>
          <a
            href={LINE_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-line px-4 py-3 text-sm shrink-0"
          >
            <span className="font-black whitespace-nowrap">無料登録</span>
            <ArrowRight size={14} />
          </a>
        </div>
      </div>
    </div>
  );
}

// ===== Stats Counter Section =====
function StatsSection() {
  const ref = useRef<HTMLDivElement>(null);
  const [started, setStarted] = useState(false);
  const c1 = useCountUp(1400, 1600, started);
  const c2 = useCountUp(100, 1400, started);
  const c3 = useCountUp(3700, 1800, started);
  const c4 = useCountUp(26, 1200, started);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) setStarted(true); },
      { threshold: 0.4 }
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  const stats = [
    { value: c1, suffix: "名以上", label: "累計受講者数" },
    { value: c2, suffix: "名以上", label: "コンサル指導" },
    { value: c3, suffix: "名超", label: "登壇実績" },
    { value: c4, suffix: "種類", label: "無料テンプレ" },
  ];

  return (
    <div ref={ref} className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6">
      {stats.map((s, i) => (
        <div key={i} className="text-center reveal" style={{ transitionDelay: `${i * 0.1}s` }}>
          <div className="count-number text-5xl md:text-6xl" style={{ color: "#06C755" }}>
            {s.value.toLocaleString()}
          </div>
          <div className="text-sm font-bold" style={{ color: "#1a1a2e" }}>{s.suffix}</div>
          <div className="text-xs mt-1" style={{ color: "#666" }}>{s.label}</div>
        </div>
      ))}
    </div>
  );
}

// ===== FAQ Item =====
function FAQItem({ q, a }: { q: string; a: string }) {
  const [open, setOpen] = useState(false);
  return (
    <div
      className="border rounded-xl overflow-hidden"
      style={{ borderColor: open ? "#06C755" : "#e5e7eb", transition: "border-color 0.2s" }}
    >
      <button
        className="w-full flex items-center justify-between p-4 text-left font-bold text-sm"
        style={{ background: open ? "#e8faf0" : "white", color: "#1a1a2e" }}
        onClick={() => setOpen(!open)}
      >
        <span className="flex items-start gap-2 pr-2">
          <span
            className="shrink-0 w-6 h-6 rounded-full flex items-center justify-center text-xs font-black text-white mt-0.5"
            style={{ background: "#06C755" }}
          >
            Q
          </span>
          <span>{q}</span>
        </span>
        <ChevronDown
          size={18}
          className="shrink-0"
          style={{
            color: "#06C755",
            transform: open ? "rotate(180deg)" : "rotate(0deg)",
            transition: "transform 0.25s cubic-bezier(0.23,1,0.32,1)",
          }}
        />
      </button>
      <div
        style={{
          maxHeight: open ? "400px" : "0",
          overflow: "hidden",
          transition: "max-height 0.35s cubic-bezier(0.23,1,0.32,1)",
        }}
      >
        <div className="px-4 pb-4 text-sm leading-relaxed" style={{ color: "#444" }}>
          <span
            className="inline-flex items-center justify-center w-6 h-6 rounded-full text-xs font-black mr-2 text-white shrink-0"
            style={{ background: "#1a1a2e" }}
          >
            A
          </span>
          {a}
        </div>
      </div>
    </div>
  );
}

// ===== Main LP =====
export default function Home() {
  useScrollReveal();

  const benefits = [
    { icon: <ImageIcon size={22} />, title: "AIで画像を作る方法", desc: "動画 約11分＋テンプレ8種類" },
    { icon: <Share2 size={22} />, title: "AIでSNS投稿を作る方法", desc: "動画 約10分＋テンプレ9種類" },
    { icon: <MessageCircle size={22} />, title: "AIで公式LINE集客を\n整える方法", desc: "動画 約8分＋テンプレ9種類" },
  ];

  const features = [
    { icon: <Gift size={20} />, title: "登録だけで\n全部もらえる", desc: "動画3本＋テンプレ26種類\nが即時配信" },
    { icon: <Smartphone size={20} />, title: "自分のペースで\n進められる", desc: "感想を送ると\n次の特典が届く設計" },
    { icon: <Shield size={20} />, title: "押し売り配信なし", desc: "興味ある人だけが\n次の案内に進める" },
    { icon: <Lock size={20} />, title: "いつでも\nブロックOK", desc: "合わなければ\nすぐに止められます" },
    { icon: <BookOpen size={20} />, title: "コピペで使える\nテンプレ", desc: "Notionで\nスマホからも簡単" },
    { icon: <Clock size={20} />, title: "動画は何度でも\n見返せる", desc: "期限なし・\n回数制限なし" },
  ];

  const faqs = [
    { q: "本当に無料ですか？", a: "はい、動画3本もテンプレート集も完全無料です。登録後に有料コミュニティ「AIあそ部」のご案内をする場合がありますが、参加は完全に任意です。" },
    { q: "動画の長さはどのくらい？", a: "特典1が約11分、特典2が約10分、特典3が約8分です。スマホでも見やすい長さに調整しています。" },
    { q: "初心者でも大丈夫ですか？", a: "はい、完全初心者向けに作っています。専門用語は最小限、コピペで試せるテンプレートを多用しています。" },
    { q: "どんなAIツールを使いますか？", a: "主にChatGPTとManus（無料）を使用します。有料ツールは必須ではありません。" },
    { q: "しつこい配信はありますか？", a: "ありません。自分のペースで進められる設計です。いつでもブロック・配信停止できます。" },
    { q: "テンプレートの使い方は？", a: "Notionの専用ページをコピーして、ChatGPTに貼り付けるだけ。「[ ]」の部分を自分用に変えれば完成です。" },
  ];

  return (
    <div className="min-h-screen overflow-x-hidden" style={{ fontFamily: "'Noto Sans JP', sans-serif" }}>

      {/* ===== HERO / FV ===== */}
      <section
        className="relative min-h-screen flex flex-col justify-center overflow-hidden"
        style={{ background: "#1a1a2e" }}
      >
        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{ backgroundImage: `url(${HERO_BG})`, opacity: 0.45 }}
        />
        <div
          className="absolute inset-0"
          style={{ background: "linear-gradient(135deg, rgba(26,26,46,0.7) 0%, rgba(26,26,46,0.3) 50%, rgba(26,26,46,0.85) 100%)" }}
        />

        <div className="relative z-10 container mx-auto px-5 pt-16 pb-24 md:pt-24 md:pb-32">
          <div className="max-w-2xl">
            {/* Badge */}
            <div
              className="inline-flex items-center gap-2 px-4 py-2 rounded-full text-sm font-bold mb-6 reveal"
              style={{ background: "rgba(6,199,85,0.15)", border: "1px solid rgba(6,199,85,0.5)", color: "#06C755" }}
            >
              <Zap size={14} className="fill-current" />
              完全無料プレゼント実施中
            </div>

            {/* Main headline — 1行14文字以内 */}
            <h1 className="reveal delay-100" style={{ lineHeight: 1.25 }}>
              <span
                className="block font-black text-white"
                style={{ fontSize: "clamp(1.6rem, 7.5vw, 3rem)", letterSpacing: "-0.01em" }}
              >
                AIを<span style={{ color: "#06C755" }}>「知識」</span>で<br />
                終わらせない。
              </span>
              <span
                className="block font-black mt-2"
                style={{ fontSize: "clamp(1.6rem, 7.5vw, 3rem)", letterSpacing: "-0.01em", color: "#06C755", whiteSpace: "nowrap" }}
              >
                使えるスキルに変える。
              </span>
            </h1>

            {/* Sub headline — 1行14文字以内 */}
            <p
              className="mt-5 text-sm md:text-base leading-loose reveal delay-200"
              style={{ color: "rgba(255,255,255,0.85)" }}
            >
              公式LINEに登録するだけで、<br />
              <strong style={{ color: "#06C755" }}>動画3本＋テンプレ26種類</strong>を<br />
              今すぐ無料でお届けします。
            </p>

            {/* Gift summary */}
            <div
              className="mt-5 p-4 rounded-2xl reveal delay-300"
              style={{ background: "rgba(255,255,255,0.07)", border: "1px solid rgba(255,255,255,0.12)", backdropFilter: "blur(8px)" }}
            >
              <div className="grid grid-cols-3 gap-3 text-center">
                {[
                  { num: "3", unit: "本", label: "動画" },
                  { num: "26", unit: "種類", label: "テンプレ" },
                  { num: "¥0", unit: "", label: "完全無料" },
                ].map((item, i) => (
                  <div key={i}>
                    <div
                      className="font-black leading-none"
                      style={{ fontFamily: "'Bebas Neue', sans-serif", fontSize: "clamp(2rem, 8vw, 2.8rem)", color: "#06C755" }}
                    >
                      {item.num}
                      <span className="text-sm ml-0.5">{item.unit}</span>
                    </div>
                    <div className="text-xs mt-1" style={{ color: "rgba(255,255,255,0.7)" }}>{item.label}</div>
                  </div>
                ))}
              </div>
            </div>

            {/* CTA */}
            <div className="mt-7 reveal delay-400">
              <LineCTAButton size="lg" label="無料で友だち追加する" />
              <p className="text-center text-xs mt-3" style={{ color: "rgba(255,255,255,0.5)" }}>
                登録1分・完全無料・ブロックOK
              </p>
            </div>
          </div>
        </div>

        <div
          className="absolute bottom-0 left-0 right-0 h-16 md:h-24"
          style={{ background: "white", clipPath: "polygon(0 60%, 100% 0, 100% 100%, 0 100%)" }}
        />
      </section>

      {/* ===== PAIN POINTS ===== */}
      <section className="py-10 md:py-16 bg-white">
        <div className="container mx-auto px-5">
          <div className="text-center mb-6 reveal">
            <p className="text-sm font-bold mb-2" style={{ color: "#06C755", letterSpacing: "0.1em" }}>
              こんなお悩みはありませんか？
            </p>
            {/* 1行14文字以内 */}
            <h2 className="text-xl md:text-3xl font-black" style={{ color: "#1a1a2e" }}>
              AIに興味があるのに<br />
              <span style={{ color: "#06C755" }}>前に進めない理由</span>
            </h2>
          </div>

          <div className="max-w-2xl mx-auto space-y-3">
            {[
              { line1: "AIに興味はあるけど、", line2: "何から始めればいいか分からない" },
              { line1: "ChatGPTを触ってみたけど、", line2: "続かない・使いこなせない" },
              { line1: "SNS発信が続かなくて、", line2: "AIで楽になるなら試したい" },
              { line1: "公式LINEを持っているけど、", line2: "活用できていない" },
              { line1: "AI画像を作りたいけど、", line2: "無料版だと枚数制限がきつい" },
              { line1: "AIを知識ではなく、", line2: "使えるスキルにしたい" },
            ].map((w, i) => (
              <div
                key={i}
                className="flex items-start gap-3 p-4 rounded-xl reveal card-hover"
                style={{ background: "#f8f9fa", border: "1px solid #e5e7eb", transitionDelay: `${i * 0.07}s` }}
              >
                <X size={16} className="shrink-0 mt-1" style={{ color: "#ef4444" }} />
                <span className="text-sm font-medium leading-relaxed" style={{ color: "#333" }}>
                  {w.line1}<br />{w.line2}
                </span>
              </div>
            ))}
          </div>

          <div
            className="mt-10 max-w-2xl mx-auto p-5 rounded-2xl text-center reveal"
            style={{ background: "linear-gradient(135deg, #1a1a2e 0%, #16213e 100%)", color: "white" }}
          >
            {/* 1行14文字以内 */}
            <p className="text-sm md:text-base font-bold leading-loose">
              AIの情報はもう十分です。<br />
              足りないのは<br />
              <span style={{ color: "#06C755" }}>「使える入口」</span>でした。
            </p>
            <p className="text-xs mt-3" style={{ color: "rgba(255,255,255,0.6)" }}>
              — 工藤晶（AI講師・AIコンサルタント）
            </p>
          </div>
        </div>
      </section>

      {/* ===== GIFT / BENEFITS ===== */}
      <section
        className="py-10 md:py-16 relative overflow-hidden"
        style={{ background: "#f0fdf4" }}
      >
        <div
          className="absolute top-0 left-0 right-0 h-12 md:h-20 bg-white"
          style={{ clipPath: "polygon(0 0, 100% 0, 100% 40%, 0 100%)" }}
        />

        <div className="container mx-auto px-5 relative z-10">
          <div className="text-center mb-6 reveal">
            <div
              className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full text-sm font-bold mb-3"
              style={{ background: "rgba(6,199,85,0.15)", color: "#06C755", border: "1px solid rgba(6,199,85,0.3)" }}
            >
              <Gift size={14} />
              登録特典
            </div>
            {/* 1行14文字以内 */}
            <h2 className="text-xl md:text-3xl font-black" style={{ color: "#1a1a2e" }}>
              友だち追加するだけで<br />
              <span style={{ color: "#06C755" }}>これだけもらえます</span>
            </h2>
          </div>

          <div className="flex justify-center mb-5 reveal">
            <img src={GIFT_IMG} alt="登録特典" className="w-24 md:w-36 float-anim" />
          </div>

          {/* Benefits cards — スマホは縦1列、タブレット以上は3列 */}
          <div className="flex flex-col gap-4 max-w-lg mx-auto md:max-w-4xl md:grid md:grid-cols-3 md:gap-5">
            {[
              {
                icon: <ImageIcon size={22} />,
                badge: "特典 1",
                title: "AIで画像を作る方法",
                desc: "動画 約11分＋テンプレ8種類",
                details: [
                  "無料でAI画像を大量に試す方法",
                  "SNS投稿用・告知バナーの作り方",
                  "AIに伝えるべき5つの要素",
                  "音声入力で画像を修正する方法",
                ],
              },
              {
                icon: <Share2 size={22} />,
                badge: "特典 2",
                title: "AIでSNS投稿を作る方法",
                desc: "動画 約10分＋テンプレ9種類",
                details: [
                  "自分らしいAI投稿術",
                  "投稿作成に必要な5つの情報",
                  "出力を育てる修正のコツ",
                  "1素材を複数SNSへ展開する方法",
                ],
              },
              {
                icon: <MessageCircle size={22} />,
                badge: "特典 3",
                title: "AIで公式LINE集客を整える方法",
                desc: "動画 約8分＋テンプレ9種類",
                details: [
                  "公式LINE集客の全体図とAI活用",
                  "登録あいさつ〜ステップ配信の設計",
                  "配信3通をAIで作る方法",
                  "売り込み感を消す修正テクニック",
                ],
              },
            ].map((b, i) => (
              <div
                key={i}
                className="bg-white rounded-2xl p-5 card-hover reveal"
                style={{ border: "2px solid #06C755", transitionDelay: `${i * 0.12}s`, boxShadow: "0 4px 24px rgba(6,199,85,0.1)" }}
              >
                <div className="flex items-center gap-3 mb-3">
                  <div
                    className="w-10 h-10 rounded-xl flex items-center justify-center shrink-0"
                    style={{ background: "#e8faf0", color: "#06C755" }}
                  >
                    {b.icon}
                  </div>
                  <div>
                    <div
                      className="text-xs font-bold px-2 py-0.5 rounded-full inline-block mb-1"
                      style={{ background: "#1a1a2e", color: "white" }}
                    >
                      {b.badge}
                    </div>
                    <h3 className="font-black text-base leading-tight" style={{ color: "#1a1a2e" }}>{b.title}</h3>
                  </div>
                </div>
                <p className="text-sm font-bold mb-3" style={{ color: "#06C755" }}>{b.desc}</p>
                <ul className="grid grid-cols-2 gap-x-3 gap-y-1.5">
                  {b.details.map((d, j) => (
                    <li key={j} className="flex items-start gap-1.5 text-xs" style={{ color: "#555" }}>
                      <CheckCircle2 size={12} className="shrink-0 mt-0.5" style={{ color: "#06C755" }} />
                      <span>{d}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          {/* Total summary */}
          <div
            className="mt-6 max-w-2xl mx-auto p-4 rounded-2xl text-center reveal"
            style={{ background: "linear-gradient(135deg, #1a1a2e 0%, #16213e 100%)", border: "2px solid rgba(6,199,85,0.4)" }}
          >
            <p className="text-white font-bold text-sm mb-3">特典の総量</p>
            <div className="grid grid-cols-3 gap-4">
              {[
                { num: "3", label: "動画\n合計約29分" },
                { num: "26", label: "種類の\nテンプレート" },
                { num: "4", label: "ページの\nNotion公開" },
              ].map((s, i) => (
                <div key={i}>
                  <div
                    className="font-black"
                    style={{ fontFamily: "'Bebas Neue', sans-serif", fontSize: "2.8rem", color: "#06C755", lineHeight: 1 }}
                  >
                    {s.num}
                  </div>
                  <div className="text-xs mt-1 whitespace-pre-line" style={{ color: "rgba(255,255,255,0.7)" }}>
                    {s.label}
                  </div>
                </div>
              ))}
            </div>
            <p className="text-xs mt-4 font-bold" style={{ color: "#06C755" }}>
              すべて完全無料・何度でも見返せる
            </p>
          </div>

          <div className="mt-6 text-center reveal">
            <LineCTAButton size="lg" label="無料で友だち追加する" />
            <p className="text-xs mt-2" style={{ color: "#888" }}>登録1分・完全無料・ブロックOK</p>
          </div>
        </div>

        <div
          className="absolute bottom-0 left-0 right-0 h-12 md:h-20"
          style={{ background: "white", clipPath: "polygon(0 60%, 100% 0, 100% 100%, 0 100%)" }}
        />
      </section>

      {/* ===== STATS ===== */}
      <section className="py-10 md:py-16 bg-white">
        <div className="container mx-auto px-5">
          <div className="text-center mb-8 reveal">
            <p className="text-sm font-bold mb-2" style={{ color: "#06C755", letterSpacing: "0.1em" }}>実績</p>
            {/* 1行14文字以内 */}
            <h2 className="text-xl md:text-3xl font-black" style={{ color: "#1a1a2e" }}>
              1,400名以上が学んだ<br />
              <span style={{ color: "#06C755" }}>AI活用の入口</span>
            </h2>
          </div>
          <StatsSection />
        </div>
      </section>

      {/* ===== PROFILE ===== */}
      <section
        className="py-10 md:py-16 relative overflow-hidden"
        style={{ background: "#1a1a2e" }}
      >
        <div className="container mx-auto px-5">
          <div className="max-w-4xl mx-auto">
              <div className="grid md:grid-cols-2 gap-6 items-center">
              <div className="flex justify-center reveal-left">
                <div className="relative">
                  <div
                    className="absolute inset-0 rounded-3xl"
                    style={{ background: "rgba(6,199,85,0.2)", transform: "translate(8px,8px)", borderRadius: "1.5rem" }}
                  />
                  <img
                    src={PROFILE_IMG}
                    alt="工藤晶"
                    className="relative rounded-3xl w-52 md:w-72 object-cover"
                    style={{ border: "2px solid rgba(6,199,85,0.4)", aspectRatio: "3/4", objectPosition: "center top" }}
                  />
                </div>
              </div>

              <div className="reveal-right">
                <p className="text-sm font-bold mb-2" style={{ color: "#06C755", letterSpacing: "0.1em" }}>
                  運営者プロフィール
                </p>
                <h2 className="text-2xl md:text-3xl font-black text-white mb-0.5">工藤 晶</h2>
                <p className="text-sm mb-3" style={{ color: "rgba(255,255,255,0.6)" }}>
                  AI講師 / AIコンサル<br />
                  自動化プロデューサー
                </p>

                <div className="grid grid-cols-2 gap-x-3 gap-y-2 mb-4">
                  {[
                    "累計1,400名以上をサポート",
                    "AIフューチャリスト協会 監修",
                    "都議会議員・企業への研修実績",
                    "3,700名超のコミュニティで登壇",
                    "60名以上在籍の起業塾で講師",
                    "コンサル指導実績100名以上",
                  ].map((item, i) => (
                    <div key={i} className="flex items-start gap-1.5 text-sm" style={{ color: "rgba(255,255,255,0.85)" }}>
                      <CheckCircle2 size={13} className="shrink-0 mt-0.5" style={{ color: "#06C755" }} />
                      <span className="leading-snug text-xs">{item}</span>
                    </div>
                  ))}
                </div>

                <blockquote
                  className="p-3 rounded-xl text-sm leading-relaxed italic"
                  style={{ background: "rgba(255,255,255,0.07)", borderLeft: "3px solid #06C755", color: "rgba(255,255,255,0.8)" }}
                >
                  「AIを"知識"じゃなくて、<br />
                  "使えるスキル"にする伴走者」
                </blockquote>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ===== FEATURES ===== */}
      <section className="py-10 md:py-16 bg-white">
        <div className="container mx-auto px-5">
          <div className="text-center mb-6 reveal">
            {/* 1行14文字以内 */}
            <h2 className="text-xl md:text-3xl font-black" style={{ color: "#1a1a2e" }}>
              このLINEが<br />
              <span style={{ color: "#06C755" }}>選ばれる理由</span>
            </h2>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-3 gap-3 max-w-3xl mx-auto">
            {features.map((f, i) => (
              <div
                key={i}
                className="p-4 rounded-2xl card-hover reveal"
                style={{ background: "#f8f9fa", border: "1px solid #e5e7eb", transitionDelay: `${i * 0.08}s` }}
              >
                <div
                  className="w-9 h-9 rounded-xl flex items-center justify-center mb-3"
                  style={{ background: "#e8faf0", color: "#06C755" }}
                >
                  {f.icon}
                </div>
                <h3 className="font-black text-xs mb-1 whitespace-pre-line" style={{ color: "#1a1a2e" }}>{f.title}</h3>
                <p className="text-xs leading-relaxed whitespace-pre-line" style={{ color: "#666" }}>{f.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ===== HOW IT WORKS ===== */}
      <section
        className="py-10 md:py-16 relative overflow-hidden"
        style={{ background: "#f0fdf4" }}
      >
        <div
          className="absolute top-0 left-0 right-0 h-12 md:h-20 bg-white"
          style={{ clipPath: "polygon(0 0, 100% 0, 100% 40%, 0 100%)" }}
        />

        <div className="container mx-auto px-5 relative z-10">
          <div className="text-center mb-6 reveal">
            {/* 1行14文字以内 */}
            <h2 className="text-xl md:text-3xl font-black" style={{ color: "#1a1a2e" }}>
              登録から特典受け取りまで<br />
              <span style={{ color: "#06C755" }}>たった3ステップ</span>
            </h2>
          </div>

          <div className="max-w-lg mx-auto">
            {[
              { step: "01", title: "下のボタンをタップ", desc: "LINEアプリが開きます" },
              { step: "02", title: "友だち追加する", desc: "1タップで完了。\n登録は1分以内" },
              { step: "03", title: "特典1が即時届く", desc: "動画＋テンプレートが\nすぐに届きます" },
            ].map((s, i) => (
              <div key={i} className="flex items-start gap-4 mb-6 reveal" style={{ transitionDelay: `${i * 0.15}s` }}>
                <div
                  className="shrink-0 rounded-2xl flex items-center justify-center font-black text-white"
                  style={{
                    fontFamily: "'Bebas Neue', sans-serif",
                    fontSize: "1.4rem",
                    width: "3.25rem",
                    height: "3.25rem",
                    background: "linear-gradient(135deg, #06C755 0%, #04a845 100%)",
                    boxShadow: "0 4px 16px rgba(6,199,85,0.3)",
                  }}
                >
                  {s.step}
                </div>
                <div className="flex-1 pt-1">
                  <h3 className="font-black text-base" style={{ color: "#1a1a2e" }}>{s.title}</h3>
                  <p className="text-sm mt-0.5 whitespace-pre-line" style={{ color: "#666" }}>{s.desc}</p>
                </div>
              </div>
            ))}
          </div>

          <div className="mt-6 text-center reveal">
            <LineCTAButton size="lg" label="無料で友だち追加する" />
            <p className="text-xs mt-3" style={{ color: "#888" }}>登録1分・完全無料・ブロックOK</p>
          </div>
        </div>

        <div
          className="absolute bottom-0 left-0 right-0 h-12 md:h-20"
          style={{ background: "white", clipPath: "polygon(0 60%, 100% 0, 100% 100%, 0 100%)" }}
        />
      </section>

      {/* ===== TARGET ===== */}
      <section className="py-10 md:py-16 bg-white">
        <div className="container mx-auto px-5">
          <div className="text-center mb-6 reveal">
            {/* 1行14文字以内 */}
            <h2 className="text-xl md:text-3xl font-black" style={{ color: "#1a1a2e" }}>
              こんな方に<br />
              <span style={{ color: "#06C755" }}>おすすめ</span>です
            </h2>
          </div>

          <div className="max-w-2xl mx-auto space-y-3">
            {[
              { line1: "AIに興味はあるけど、", line2: "何から始めればいいか分からない" },
              { line1: "ChatGPTを触ってみたけど、", line2: "続かない・使いこなせない" },
              { line1: "SNS発信が続かなくて、", line2: "AIで楽にしたい" },
              { line1: "公式LINEを持っているけど、", line2: "活用できていない" },
              { line1: "AI画像を作りたいけど、", line2: "無料版だと枚数制限がきつい" },
              { line1: "個人事業主・講師・コーチ・", line2: "サロンオーナー・店舗経営者" },
              { line1: "AIを実際に使えるスキルとして", line2: "身につけたい" },
            ].map((item, i) => (
              <div
                key={i}
                className="flex items-start gap-3 p-4 rounded-xl reveal"
                style={{ background: "#f0fdf4", border: "1px solid rgba(6,199,85,0.25)", transitionDelay: `${i * 0.07}s` }}
              >
                <CheckCircle2 size={17} className="shrink-0 mt-1" style={{ color: "#06C755" }} />
                <span className="text-sm font-medium leading-relaxed" style={{ color: "#333" }}>
                  {item.line1}<br />{item.line2}
                </span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ===== FAQ ===== */}
      <section className="py-10 md:py-16" style={{ background: "#f8f9fa" }}>
        <div className="container mx-auto px-5">
          <div className="text-center mb-6 reveal">
            <h2 className="text-xl md:text-3xl font-black" style={{ color: "#1a1a2e" }}>
              よくある<span style={{ color: "#06C755" }}>ご質問</span>
            </h2>
          </div>

          <div className="max-w-2xl mx-auto space-y-3">
            {faqs.map((faq, i) => (
              <div key={i} className="reveal" style={{ transitionDelay: `${i * 0.07}s` }}>
                <FAQItem q={faq.q} a={faq.a} />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ===== FINAL CTA ===== */}
      <section
        className="py-14 md:py-24 relative overflow-hidden"
        style={{ background: "#1a1a2e" }}
      >
        <div
          className="absolute inset-0 bg-cover bg-center opacity-20"
          style={{ backgroundImage: `url(${HERO_BG})` }}
        />
        <div
          className="absolute inset-0"
          style={{ background: "linear-gradient(135deg, rgba(26,26,46,0.9) 0%, rgba(26,26,46,0.7) 100%)" }}
        />

        <div className="relative z-10 container mx-auto px-5 text-center">
          <div className="max-w-sm mx-auto">
            <div
              className="inline-flex items-center gap-2 px-4 py-2 rounded-full text-sm font-bold mb-6 reveal"
              style={{ background: "rgba(6,199,85,0.15)", border: "1px solid rgba(6,199,85,0.4)", color: "#06C755" }}
            >
              <Gift size={14} />
              今すぐ無料で受け取れます
            </div>

            {/* 1行14文字以内 */}
            <h2
              className="font-black text-white mb-4 reveal delay-100"
              style={{ fontSize: "clamp(1.5rem, 7vw, 2.5rem)", lineHeight: 1.4 }}
            >
              動画3本＋<br />
              テンプレ26種類<br />
              <span style={{ color: "#06C755" }}>完全無料</span>でプレゼント
            </h2>

            {/* 1行14文字以内 */}
            <p className="text-sm mb-8 reveal delay-200 leading-loose" style={{ color: "rgba(255,255,255,0.75)" }}>
              登録は1分。押し売りなし。<br />
              いつでもブロックOK。
            </p>

            <div className="reveal delay-300">
              <LineCTAButton size="lg" label="今すぐ無料で登録する" />
            </div>

            <div className="mt-6 flex flex-wrap justify-center gap-4 reveal delay-400">
              {[
                { icon: <Shield size={13} />, text: "完全無料" },
                { icon: <Lock size={13} />, text: "ブロックOK" },
                { icon: <Zap size={13} />, text: "登録後すぐ届く" },
              ].map((item, i) => (
                <div key={i} className="flex items-center gap-1.5 text-xs" style={{ color: "rgba(255,255,255,0.6)" }}>
                  <span style={{ color: "#06C755" }}>{item.icon}</span>
                  {item.text}
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ===== FOOTER ===== */}
      <footer
        className="py-8 text-center text-xs"
        style={{ background: "#111", color: "rgba(255,255,255,0.4)" }}
      >
        <p>© 2024 工藤晶 All Rights Reserved.</p>
        <p className="mt-1">
          <a href={LINE_URL} target="_blank" rel="noopener noreferrer" style={{ color: "#06C755" }}>
            公式LINE登録はこちら
          </a>
        </p>
      </footer>

      <StickyCTA />
    </div>
  );
}
