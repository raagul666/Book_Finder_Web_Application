import Sidebar from '../components/Sidebar'
import Header from '../components/Header'

const Support = () => {
  return (
    <div className="app-container">
      <Sidebar />
      <main className="main-content">
        <Header />
        <div className="content">
          <h2>Support</h2>
          <p>Contact support at: support@bookbase.com</p>
        </div>
      </main>
    </div>
  )
}

export default Support