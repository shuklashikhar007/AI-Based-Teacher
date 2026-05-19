import { Link } from 'react-router-dom'

function Login() {
  return (
    <div className='min-h-screen bg-[#020617] flex items-center justify-center px-6 relative overflow-hidden'>
      <div className='absolute w-[500px] h-[500px] rounded-full bg-cyan-500/20 blur-3xl -top-40 -left-40'></div>

      <div className='absolute w-[500px] h-[500px] rounded-full bg-blue-500/20 blur-3xl -bottom-40 -right-40'></div>

      <div className='w-full max-w-md relative z-10'>
        <div className='p-10 rounded-3xl border border-white/10 bg-white/5 backdrop-blur-2xl shadow-2xl'>
          <div className='text-center mb-8'>
            <h1 className='text-4xl font-black text-white mb-3'>Welcome Back</h1>

            <p className='text-gray-400'>
              Continue your AI powered learning journey.
            </p>
          </div>

          <form className='space-y-6'>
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
                placeholder='Enter your password'
                className='w-full px-5 py-4 rounded-2xl bg-white/5 border border-white/10 text-white outline-none focus:border-cyan-400 transition'
              />
            </div>

            <button className='w-full py-4 rounded-2xl bg-gradient-to-r from-cyan-400 to-blue-500 text-white font-bold text-lg hover:scale-[1.02] transition'>
              Login
            </button>
          </form>

          <p className='text-center text-gray-400 mt-8'>
            Don’t have an account?

            <Link
              to='/register'
              className='text-cyan-400 ml-2 hover:underline'
            >
              Register
            </Link>
          </p>
        </div>
      </div>
    </div>
  )
}

export default Login