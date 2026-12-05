import { useState } from 'react'
import heroImg from './assets/hero.png'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import './App.css'

function App() {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-slate-950">
      <h1 className="text-7xl font-bold text-blue-200">
        DogTorCat
      </h1>
      <div className="flex gap-5 mt-10">
        <button className="bg-slate-600 rounded-xl px-10 py-5 text-4xl text-slate-200 font-bold transition duration-200 hover:-translate-y-1 active:scale-95 hover:bg-slate-400 hover:text-slate-950 cursor-pointer">
          เข้าใจ
        </button>
        <button className="bg-slate-600 rounded-xl px-10 py-5 text-4xl text-slate-200 font-bold transition duration-200 hover:-translate-y-1 active:scale-95 hover:bg-slate-400 hover:text-slate-950 cursor-pointer">
          คำว่า
        </button>
        <button className="bg-slate-600 rounded-xl px-10 py-5 text-4xl text-slate-200 font-bold transition duration-200 hover:-translate-y-1 active:scale-95 hover:bg-slate-400 hover:text-slate-950 cursor-pointer">
          เทสป่ะ
        </button>
      </div>
    </div>
  )
}

export default App
