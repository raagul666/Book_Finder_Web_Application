import Sidebar from '../components/Sidebar'
import Header from '../components/Header'

const Library = () => {
  return (
    <div className="app-container">
      <Sidebar />
      <main className="main-content">
        <Header />
        <div className="content">
          <h2>My Library</h2>
          <p>Your saved books will appear here</p>
        </div>
      </main>
    </div>
  )
}

export default Library