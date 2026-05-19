import Navbar from '../components/Navbar'
import HeroSection from '../components/HeroSection'
function Home() {
  return (
    <div className='min-h-screen bg-[#020617] overflow-hidden relative'>
      <div className='absolute inset-0 bg-[radial-gradient(circle_at_top,rgba(56,189,248,0.15),transparent_35%)]'></div>
      <Navbar />
      <HeroSection />
      <section className='max-w-7xl mx-auto px-6 pb-28 relative z-10'>
        <div className='grid grid-cols-1 md:grid-cols-3 gap-8'>
          <div className='p-8 rounded-3xl border border-white/10 bg-white/5 backdrop-blur-xl hover:-translate-y-2 transition duration-300'>
            <div className='text-5xl mb-4'>📄</div>
            <h3 className='text-2xl font-bold text-white mb-4'>Upload PDFs</h3>
            <p className='text-gray-400 leading-relaxed'>
              Upload your notes and interact with them using modern AI.
            </p>
          </div>
          <div className='p-8 rounded-3xl border border-white/10 bg-white/5 backdrop-blur-xl hover:-translate-y-2 transition duration-300'>
            <div className='text-5xl mb-4'>🤖</div>
            <h3 className='text-2xl font-bold text-white mb-4'>AI Chat</h3>
            <p className='text-gray-400 leading-relaxed'>
              Ask questions, generate summaries, and understand difficult topics.
            </p>
          </div>
          <div className='p-8 rounded-3xl border border-white/10 bg-white/5 backdrop-blur-xl hover:-translate-y-2 transition duration-300'>
            <div className='text-5xl mb-4'>🧠</div>
            <h3 className='text-2xl font-bold text-white mb-4'>Smart Quizzes</h3>
            <p className='text-gray-400 leading-relaxed'>
              Generate quizzes and flashcards automatically from study material.
            </p>
          </div>
        </div>
      </section>
    </div>
  )
}
export default Home