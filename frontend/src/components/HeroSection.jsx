import { Link } from 'react-router-dom'

function HeroSection() {
  return (
    <section className='min-h-screen flex items-center justify-center px-6 relative z-10'>
      <div className='max-w-6xl mx-auto text-center'>
        <div className='inline-block px-4 py-2 rounded-full border border-cyan-400/30 bg-cyan-400/10 text-cyan-300 text-sm mb-6'>
          AI Powered Learning Platform
        </div>

        <h1 className='text-5xl md:text-7xl font-black text-white leading-tight'>
          Learn Smarter With
          <span className='block bg-gradient-to-r from-cyan-400 to-blue-500 bg-clip-text text-transparent'>
            AI Learning Companion
          </span>
        </h1>

        <p className='text-gray-400 text-lg mt-8 max-w-3xl mx-auto leading-relaxed'>
          Upload notes, interact with PDFs, generate quizzes, summarize lectures,
          and accelerate your learning using AI.
        </p>

        <div className='flex flex-col sm:flex-row items-center justify-center gap-4 mt-10'>
          <Link
            to='/register'
            className='px-8 py-4 rounded-2xl bg-white text-black font-bold text-lg hover:scale-105 transition'
          >
            Start Learning
          </Link>

          <Link
            to='/login'
            className='px-8 py-4 rounded-2xl border border-white/20 text-white hover:bg-white/10 transition text-lg'
          >
            Login
          </Link>
        </div>
      </div>
    </section>
  )
}

export default HeroSection