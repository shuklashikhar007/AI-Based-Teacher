import { Link } from 'react-router-dom'

function NotFound() {
  return (
    <div className='min-h-screen bg-black flex flex-col items-center justify-center text-white px-6'>
      <h1 className='text-8xl font-black mb-4'>404</h1>

      <p className='text-gray-400 text-xl mb-8'>
        Page not found
      </p>

      <Link
        to='/'
        className='px-6 py-3 rounded-2xl bg-white text-black font-semibold'
      >
        Go Home
      </Link>
    </div>
  )
}

export default NotFound