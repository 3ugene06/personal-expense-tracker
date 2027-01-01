import Title from '../../components/Title/Title.jsx'
import './Login.css'
import InputFields from '../../components/InputFields/InputFields.jsx'
function Login({ onLogin, onCreateAccount }) {
    return (
        <main className="app-header">
            
            <img
                className="app-logo"
                src="/Blue%20Wallet%20Finance%20Icon.png"
                alt="Personal Expense Tracker logo"
            />

            <Title page="Login" />
            <InputFields />
            <div className="auth-actions">
                <button className="login-button" type="button" onClick={onLogin}>
                    Login
                </button>
                <p className="auth-divider">or</p>
                <button className="create-account-button" type="button" onClick={onCreateAccount}>
                    Create Account
                </button>
            </div>
        </main>
    )
}


export default Login