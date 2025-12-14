import { useEffect, useState } from 'react'
import { supabase } from './lib/supabaseClient'
import PostCard from './components/PostCard'

function App() {
  const [posts, setPosts] = useState([])
  const [newPost, setNewPost] = useState('')
  const [session, setSession] = useState(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const initAuth = async () => {
      const { data: { session } } = await supabase.auth.getSession()
      
      if (!session) {
        const { data: anonSession } = await supabase.auth.signInAnonymously()
        setSession(anonSession)
      } else {
        setSession(session)
      }
    }

    initAuth()

    fetchPosts()
  }, [])

  const fetchPosts = async () => {
    setLoading(true)
    const { data, error } = await supabase
      .from('posts')
      .select('*')
      .order('created_at', { ascending: false })
    
    if (!error) setPosts(data)
    setLoading(false)
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    if (!newPost.trim() || !session) return

    const { error } = await supabase
      .from('posts')
      .insert([{ content: newPost, user_id: session.user.id }])

    if (!error) {
      setNewPost('')
      fetchPosts()
    }
  }

  return (
    <div className="min-h-screen bg-sage-50 py-8 px-4 font-sans">
      <div className="max-w-2xl mx-auto">
        <header className="mb-8 text-center">
          <h1 className="text-3xl font-bold text-sage-800 mb-2">Empativ</h1>
          <p className="text-sage-600">Ruang cerita aman tanpa beban identitas.</p>
        </header>

        <div className="bg-white p-6 rounded-2xl shadow-sm border border-sage-200 mb-8">
          <form onSubmit={handleSubmit}>
            <textarea
              className="w-full bg-sage-50/50 border border-sage-200 rounded-xl p-4 text-sage-900 placeholder-sage-400 focus:ring-2 focus:ring-sage-300 focus:border-transparent outline-none transition-all resize-none h-32"
              placeholder="Apa yang sedang kamu rasakan hari ini?"
              value={newPost}
              onChange={(e) => setNewPost(e.target.value)}
            />
            <div className="flex justify-end mt-3">
              <button 
                type="submit"
                className="bg-sage-500 hover:bg-sage-600 text-white font-medium py-2 px-6 rounded-lg shadow-sm transition-colors duration-200"
              >
                Kirim Cerita
              </button>
            </div>
          </form>
        </div>

        <div className="space-y-4">
          {loading ? (
            <p className="text-center text-sage-400 animate-pulse">Memuat cerita...</p>
          ) : (
            posts.map(post => (
              <PostCard 
                key={post.id} 
                post={post} 
                currentUserId={session?.user?.id}
                onDelete={(id) => setPosts(posts.filter(p => p.id !== id))}
              />
            ))
          )}
        </div>
      </div>
    </div>
  )
}

export default App
