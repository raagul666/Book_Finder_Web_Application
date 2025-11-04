import Sidebar from '../components/Sidebar'
import Header from '../components/Header'

const Favorites = () => {
  return (
    <div className="app-container">
      <Sidebar />
      <main className="main-content">
        <Header />
        <div className="content">
          <h2>Favorite Books</h2>
          <p>Your favorite books will appear here</p>
        </div>
      </main>
    </div>
  )
}

export default Favorites