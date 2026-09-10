import Link from "next/link";
import { useRouter } from "next/router";

const ITEMS = [
  { href: "/", label: "Ana Sayfa", icon: "◎" },
  { href: "/track", label: "Takip", icon: "▤" },
  { href: "/learn", label: "Öğren", icon: "✺" },
];

export default function BottomNav() {
  const router = useRouter();
  return (
    <nav className="bottom-nav">
      {ITEMS.map((item) => {
        const active = router.pathname === item.href;
        return (
          <Link key={item.href} href={item.href} className={`nav-item${active ? " active" : ""}`}>
            <span style={{ fontSize: 16 }}>{item.icon}</span>
            <span>{item.label}</span>
          </Link>
        );
      })}
    </nav>
  );
}
