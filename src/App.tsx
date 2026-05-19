
import './App.css'
import Dashboard from './components/Dashboard'
import Sidebar from './components/Sidebar'
import { BrowserRouter, Route, Routes } from 'react-router-dom'
import Login from './components/Login'
import Singles from './components/Singles'


function App() {
  return (
    <>
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Login />} />
          <Route
            path="/dashboard"
            element={
              <div className="app-layout">
                <Sidebar />
                <Dashboard />
              </div>
            }
          />
          <Route path="/singles"
          element={
              <div className="app-layout">
                <Sidebar />
                <Singles />
              </div>
            }
          />
        </Routes>
      </BrowserRouter>
    </>
  )
}
export default App
