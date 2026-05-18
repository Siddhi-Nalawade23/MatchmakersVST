
import './App.css'
import Dashboard from './components/Dashboard'
import Sidebar from './components/Sidebar'
import { BrowserRouter, Route, Routes } from 'react-router-dom'
import Login from './components/Login'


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
        </Routes>
      </BrowserRouter>
    </>
  )
}
export default App
