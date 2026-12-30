import { useState } from 'react'

function App() {
  const [count, setCount] = useState(0)

  return (
    <main className="flex min-h-svh flex-col items-center justify-center gap-6 bg-slate-50 px-4 text-center text-slate-900">
      <h1 className="text-4xl font-bold">React + Vite + Tailwind CSS</h1>
      <p className="text-slate-600">
        React + Vite + Tailwind css 환경이 준비되었습니다.
        한예은이 만든 앱입니다.
      </p>
      <p className="text-slate-600">
        배화여자대학교
      </p>
      <button
        type="button"
        className="cursor-pointer rounded-lg bg-blue-600 px-5 py-2.5 font-medium text-white hover:bg-blue-700"
        onClick={() => setCount((count) => count + 1)}
      >
        클릭 수: {count}
      </button>
    </main>
  )
}

export default App
