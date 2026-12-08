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
        </main>
    )
}


export default App
