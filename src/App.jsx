
import { useState } from 'react'
import Login from './pages/LoginFolder/Login.jsx'
import Dashboard from './pages/DashboardFolder/Dashboard.jsx'

function App() {
    const [showDashboard, setShowDashboard] = useState(false)

    return showDashboard
        ? <Dashboard />
        : <Login onLogin={() => setShowDashboard(true)} />
}

export default App
