export default function RegisterPage() {
  return (
    <div className="flex min-h-screen items-center justify-center">
      <div className="bg-white rounded-xl shadow-lg p-8 w-full max-w-md">
        <h1 className="text-2xl font-bold text-center mb-6">회원가입</h1>
        <form className="flex flex-col gap-4">
          <input
            type="text"
            placeholder="이름"
            className="border rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-primary-500"
          />
          <input
            type="email"
            placeholder="이메일"
            className="border rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-primary-500"
          />
          <input
            type="password"
            placeholder="비밀번호"
            className="border rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-primary-500"
          />
          <button
            type="submit"
            className="bg-primary-600 text-white rounded-lg py-3 font-semibold hover:bg-primary-700 transition"
          >
            가입하기
          </button>
        </form>
      </div>
    </div>
  );
}
