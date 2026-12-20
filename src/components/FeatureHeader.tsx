import Link from "next/link";
import type { CSSProperties } from "react";

type FeatureHeaderProps = {
  title: string;
};

const NAV_ITEMS = [
  { href: "/", label: "Home" },
  { href: "/swap", label: "Swap" },
  { href: "/liquidity", label: "Earn" },
  { href: "/#activity", label: "Activity" },
] as const;

const pillStyle: CSSProperties = {
  background: "#f1f6ff",
  border: "1px solid #dbeafe",
  borderRadius: 999,
  color: "#0f4fe6",
  fontSize: 14,
  fontWeight: 700,
  lineHeight: 1,
  padding: "10px 16px",
  textDecoration: "none",
  whiteSpace: "nowrap",
};

export function FeatureHeader({ title }: FeatureHeaderProps) {
  return (
    <header
      style={{
        borderBottom: "1px solid #e2e8f0",
        display: "grid",
        gap: 18,
        marginBottom: 28,
        paddingBottom: 22,
      }}
    >
      <div
        style={{
          alignItems: "flex-start",
          display: "flex",
          flexWrap: "wrap",
          gap: 16,
          justifyContent: "space-between",
        }}
      >
        <div style={{ display: "grid", gap: 6, minWidth: 0 }}>
          <span
            style={{
              color: "#0f4fe6",
              fontSize: 12,
              fontWeight: 800,
              letterSpacing: "0.14em",
              textTransform: "uppercase",
            }}
          >
            B00ZZ FI
          </span>
          <h1
            style={{
              color: "#0f172a",
              fontSize: "clamp(28px, 5vw, 36px)",
              fontWeight: 800,
              letterSpacing: "-0.02em",
              lineHeight: 1.1,
              margin: 0,
            }}
          >
            {title}
          </h1>
        </div>
        <Link
          href="/"
          style={{
            ...pillStyle,
            background: "#1769ff",
            border: "1px solid #1769ff",
            borderRadius: 14,
            boxShadow: "0 10px 22px rgba(23, 105, 255, 0.2)",
            color: "#ffffff",
            padding: "12px 18px",
          }}
        >
          ← Back to Home
        </Link>
      </div>
      <nav
        aria-label="Feature navigation"
        style={{ display: "flex", flexWrap: "wrap", gap: 8 }}
      >
        {NAV_ITEMS.map((item) => (
          <Link key={item.href} href={item.href} style={pillStyle}>
            {item.label}
          </Link>
        ))}
      </nav>
    </header>
  );
}
