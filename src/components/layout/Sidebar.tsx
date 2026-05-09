import Link from "next/link";

const navItems = [
  { href: "/dashboard", label: "대시보드" },
  { href: "/lessons", label: "레슨" },
  { href: "/analysis", label: "스윙 분석" },
  { href: "/progress", label: "실력 추적" },
  { href: "/settings", label: "설정" },
];

export function Sidebar() {
  return (
    <aside className="w-64 min-h-screen bg-primary-900 text-white flex flex-col">
      <div className="p-6 border-b border-primary-700">
        <h1 className="text-xl font-bold">Golf Coach</h1>
      </div>
      <nav className="flex-1 p-4">
        <ul className="space-y-1">
          {navItems.map((item) => (
            <li key={item.href}>
              <Link
                href={item.href}
                className="block px-4 py-2 rounded-lg hover:bg-primary-700 transition text-sm"
              >
                {item.label}
              </Link>
            </li>
          ))}
        </ul>
      </nav>
    </aside>
  );
}
