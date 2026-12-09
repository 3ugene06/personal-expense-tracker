import Title from './components/Title/Title.jsx'
import './App.css'
import InputFields from './components/InputFields/InputFields.jsx'
function App() {
    return (
        <main className="app-header">
            
            <img
                className="app-logo"
                src="/Blue%20Wallet%20Finance%20Icon.png"
                alt="Personal Expense Tracker logo"
            />

            <Title />
            <InputFields />
            <div className="auth-actions">
                <button className="login-button" type="button">
                    Login
                </button>
                <p className="auth-divider">or</p>
                <button className="create-account-button" type="button">
                    Create Account
                </button>
            </div>
        </main>
    )
}


export default App
