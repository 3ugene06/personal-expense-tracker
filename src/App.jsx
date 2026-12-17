
import { useState } from 'react'
import Login from './pages/LoginFolder/Login.jsx'
import Dashboard from './pages/DashboardFolder/Dashboard.jsx'
import {Routes, Route} from 'react-router'
import Balance from './pages/BalanceFolder/Balance.jsx'
function App() {
    const [showDashboard, setShowDashboard] = useState(false)

    if(!showDashboard){
        return <Login onLogin={() => setShowDashboard(true)} />
    }
    return(
        <Routes>
            <Route path="/" element={<Dashboard />} />
            <Route path="/balance" element={<Balance />} />
        </Routes>
    )
}

export default App
