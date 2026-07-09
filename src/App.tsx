
import './App.css'
import Dashboard from './components/Dashboard'
import Sidebar from './components/Sidebar'
import { BrowserRouter, Route, Routes } from 'react-router-dom'
import Login from './components/Login'
import Singles from './components/Singles'
import Addsingle from './components/Addsingle'
import { ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import { DiVim } from 'react-icons/di'
import Settings from './components/Settings'
import Chat from './components/Chat'
import SignUp from './components/SignUp'
import ProfileView from './components/ProfileView'
import AuthCallback from './components/AuthCallback'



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
          <Route path="/add-single"
            element={
              <>
                <Sidebar />
                <Addsingle />
              </>
            }
          />
          <Route
            path="/settings"
            element={
              <> <Sidebar />
                <Settings />
              </>}
          />
          <Route
            path='/chat'
            element={
              <>
                <Sidebar />
                <Chat />
              </>
            }
          />
          <Route
            path='/signup'
            element={
              <SignUp />
            }
          />
          <Route
            path='/singles/profileview/:id'
            element={
              <>
                <Sidebar />
                <ProfileView />
              </>

            }
          />
          <Route path="/auth/callback"
          element={<AuthCallback />} />
        </Routes>
        
        <ToastContainer />
      </BrowserRouter>
    </>
  )
}
export default App
