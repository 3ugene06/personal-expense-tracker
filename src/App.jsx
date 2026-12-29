
import { useState } from 'react'
import Login from './pages/LoginFolder/Login.jsx'
import Dashboard from './pages/DashboardFolder/Dashboard.jsx'
import {Routes, Route} from 'react-router'
import Balance from './pages/BalanceFolder/Balance.jsx'
import CreateAccount from './pages/CreateAccFolder/createAccount.jsx'
function App() {
    const [showDashboard, setShowDashboard] = useState(false)
    const [showCreateAccount, setShowCreateAccount] = useState(false)
    if(!showDashboard){
        if(showCreateAccount){
            return(
                <CreateAccount 
                    onBack={() =>setShowCreateAccount(false)}
                />
            )
        }
        return(
            <Login 
                onLogin={() => setShowDashboard(true)}
                onCreateAccount={() => setShowCreateAccount(true)}
            />
        )
        
    }
    return(
        <Routes>
            <Route path="/" element={<Dashboard />} />
            <Route path="/balance" element={<Balance />} />
        </Routes>
    )
}

export default App
