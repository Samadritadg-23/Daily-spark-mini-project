import { useState , useEffect} from 'react'
import './App.css'
import Navbar from './assets/components/navbar'
import Card from './assets/components/card'
import { Routes, Route } from "react-router-dom"
import Liked from './assets/components/liked'

function App() {


  const [likedQuotes, setLikedQuotes] = useState([])
  const likeNo = likedQuotes.length;

  useEffect(() => {
    const savedQuotes = localStorage.getItem("likedQuotes")
    if (savedQuotes) {
      setLikedQuotes(JSON.parse(savedQuotes))
    }
  }, [])

  useEffect(() => {
    localStorage.setItem("likedQuotes", JSON.stringify(likedQuotes))
  }, [likedQuotes])

  return (
    <div className="min-h-screen bg-[radial-gradient(ellipse_at_top_right,_var(--tw-gradient-stops))] from-purple-300 via-slate-50 to-fuchsia-100">

      <Navbar  likeNo={likeNo}/>

      <Routes>

        <Route
          path="/"
          element={
            <div className="flex items-center justify-center min-h-screen">
              <Card likedQuotes={likedQuotes} setLikedQuotes={setLikedQuotes} />
            </div>
          }
        />

        <Route
          path="/liked"
          element={<Liked likedQuotes={likedQuotes} setlikedQuotes={setLikedQuotes} />}
        />

      </Routes>

    </div>
  )
}

export default App