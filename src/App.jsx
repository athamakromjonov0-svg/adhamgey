import React, { useRef, useState } from 'react'

function App() {

  const [count, setCount] = useState(0)

  const timerRef = useRef(null)

  const startTimer = () => {

    if (timerRef.current !== null) return

    timerRef.current = setInterval(() => {
      setCount(prev => prev + 1)
    }, 1000)
  }

  const stopTimer = () => {

    clearInterval(timerRef.current)

    timerRef.current = null
  }

  const resetTimer = () => {

    clearInterval(timerRef.current)

    timerRef.current = null

    setCount(0)
  }

  return (
    <div className='h-screen flex items-center justify-center bg-gradient-to-r from-slate-900 via-black to-slate-900'>

      <div className='bg-white/10 backdrop-blur-md border border-white/20 shadow-2xl rounded-3xl p-10 w-[400px]'>

        <h1 className='text-white text-center text-4xl font-bold mb-8'>
          Stopwatch
        </h1>

        <div className='flex items-center justify-center mb-10'>

          <div className='w-[220px] h-[220px] rounded-full border-[8px] border-cyan-400 flex items-center justify-center '>

            <h1 className='text-6xl font-bold text-white'>
              {count}
            </h1>

          </div>

        </div>

        <div className='flex justify-center gap-4'>

          <button
            onClick={startTimer}
            className='bg-green-500 hover:bg-green-600 duration-300 text-white px-6 py-3 rounded-2xl font-semibold shadow-lg'
          >
            Start
          </button>

          <button
            onClick={stopTimer}
            className='bg-red-500 hover:bg-red-600 duration-300 text-white px-6 py-3 rounded-2xl font-semibold shadow-lg'
          >
            Stop
          </button>

          <button
            onClick={resetTimer}
            className='bg-cyan-500 hover:bg-cyan-600 duration-300 text-white px-6 py-3 rounded-2xl font-semibold shadow-lg'
          >
            Reset
          </button>

        </div>

      </div>

    </div>
  )
}

export default App