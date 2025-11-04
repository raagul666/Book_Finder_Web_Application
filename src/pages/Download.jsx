import Sidebar from '../components/Sidebar'
import Header from '../components/Header'

const Download = () => {
  return (
    <div className="app-container">
      <Sidebar />
      <main className="main-content">
        <Header />
        <div className="content">
          <h2>Downloads</h2>
          <p>Your downloaded books will appear here</p>
        </div>
      </main>
    </div>
  )
}

export default Download