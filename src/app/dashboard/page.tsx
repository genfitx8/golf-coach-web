export default function DashboardPage() {
  return (
    <div className="p-8">
      <h1 className="text-2xl font-bold mb-6">대시보드</h1>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-white rounded-xl shadow p-6">
          <h2 className="text-sm text-gray-500 mb-1">이번 달 레슨</h2>
          <p className="text-3xl font-bold text-primary-700">0</p>
        </div>
        <div className="bg-white rounded-xl shadow p-6">
          <h2 className="text-sm text-gray-500 mb-1">스윙 분석 횟수</h2>
          <p className="text-3xl font-bold text-primary-700">0</p>
        </div>
        <div className="bg-white rounded-xl shadow p-6">
          <h2 className="text-sm text-gray-500 mb-1">핸디캡</h2>
          <p className="text-3xl font-bold text-primary-700">—</p>
        </div>
      </div>
    </div>
  );
}
