import Link from "next/link";

export default function Home() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center p-24">
      <h1 className="text-4xl font-bold text-primary-700 mb-4">Golf Coach</h1>
      <p className="text-lg text-gray-600 mb-8">
        AI 기반 골프 코칭 플랫폼
      </p>
      <div className="flex gap-4">
        <Link
          href="/dashboard"
          className="px-6 py-3 bg-primary-600 text-white rounded-lg hover:bg-primary-700 transition"
        >
          대시보드
        </Link>
        <Link
          href="/(auth)/login"
          className="px-6 py-3 border border-primary-600 text-primary-700 rounded-lg hover:bg-primary-50 transition"
        >
          로그인
        </Link>
      </div>
    </main>
  );
}
