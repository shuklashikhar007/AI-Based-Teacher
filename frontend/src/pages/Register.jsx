import { Link } from 'react-router-dom'

function Register() {
  return (
    <div className='min-h-screen bg-[#020617] flex items-center justify-center px-6 relative overflow-hidden'>
      <div className='absolute w-[500px] h-[500px] rounded-full bg-purple-500/20 blur-3xl -top-40 -right-40'></div>

      <div className='absolute w-[500px] h-[500px] rounded-full bg-cyan-500/20 blur-3xl -bottom-40 -left-40'></div>

      <div className='w-full max-w-md relative z-10'>
        <div className='p-10 rounded-3xl border border-white/10 bg-white/5 backdrop-blur-2xl shadow-2xl'>
          <div className='text-center mb-8'>
            <h1 className='text-4xl font-black text-white mb-3'>Create Account</h1>

            <p className='text-gray-400'>
              Start learning smarter with AI.
            </p>
          </div>

          <form className='space-y-6'>
            <div>
              <label className='block text-sm text-gray-300 mb-2'>
                Full Name
              </label>

              <input
                type='text'
                placeholder='Enter your name'
                className='w-full px-5 py-4 rounded-2xl bg-white/5 border border-white/10 text-white outline-none focus:border-cyan-400 transition'
              />
            </div>

            <div>
              <label className='block text-sm text-gray-300 mb-2'>
                Email
              </label>

              <input
                type='email'
                placeholder='Enter your email'
                className='w-full px-5 py-4 rounded-2xl bg-white/5 border border-white/10 text-white outline-none focus:border-cyan-400 transition'
              />
            </div>

            <div>
              <label className='block text-sm text-gray-300 mb-2'>
                Password
              </label>

              <input
                type='password'
                placeholder='Create password'
                className='w-full px-5 py-4 rounded-2xl bg-white/5 border border-white/10 text-white outline-none focus:border-cyan-400 transition'
              />
            </div>

            <button className='w-full py-4 rounded-2xl bg-gradient-to-r from-purple-500 to-cyan-500 text-white font-bold text-lg hover:scale-[1.02] transition'>
              Create Account
            </button>
          </form>

          <p className='text-center text-gray-400 mt-8'>
            Already have an account?

            <Link
              to='/login'
              className='text-cyan-400 ml-2 hover:underline'
            >
              Login
            </Link>
          </p>
        </div>
      </div>
    </div>
  )
}

export default Register