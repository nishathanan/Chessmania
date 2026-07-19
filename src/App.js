import './App.css'
import { createBrowserRouter, RouterProvider } from 'react-router-dom'
import Header from './components/Header'
import Footer from './components/Footer'
import TournamentList from './components/TournamentList'
import TournamentDetails from './components/TournamentDetails'
import Tournaments from './components/Tournaments'
import Leaderboard from './components/Leaderboard'
import Standings from './components/Standings'
import Players from './components/Players'
import Register from './components/Register'
import Login from './components/Login'

function withLayout(Component, props = {}) {
  return (
    <div className="page-wrapper">
      <Header />
      <Component {...props} />
      <Footer />
    </div>
  )
}

const router = createBrowserRouter([
  { path: '/', element: withLayout(TournamentList) },
  { path: '/tournaments', element: withLayout(Tournaments) },
  { path: '/tournament/:id', element: withLayout(TournamentDetails) },
  { path: '/leaderboard', element: withLayout(Leaderboard) },
  { path: '/standings', element: withLayout(Standings) },
  { path: '/players', element: withLayout(Players) },
  { path: '/register', element: withLayout(Register) },
  { path: '/login', element: withLayout(Login) },
])

function App() {
  return <RouterProvider router={router} />
}

export default App