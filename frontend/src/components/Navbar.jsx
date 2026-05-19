import { Link } from 'react-router-dom'
function Navbar() {
  return (
    <nav className='w-full border-b border-white/10 bg-black/40 backdrop-blur-xl sticky top-0 z-50'>
      <div className='max-w-7xl mx-auto px-6 py-4 flex items-center justify-between'>
        <Link
          to='/'
          className='text-2xl font-black tracking-wide text-white'
        >
          AI Learn
        </Link>
        <div className='flex items-center gap-4'>
          <Link
            to='/login'
            className='text-gray-300 hover:text-white transition'
          >
            Login
          </Link>
          <Link
            to='/register'
            className='px-5 py-2 rounded-xl bg-white text-black font-semibold hover:scale-105 transition'
          >
            Get Started
          </Link>
        </div>
      </div>
    </nav>
  )
}