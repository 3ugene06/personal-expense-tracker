import { useNavigate } from 'react-router'
import './Balance.css'
import Cards from '../../components/Cards/Cards.jsx'

function Balance() {
    const navigate = useNavigate();
    let CurrentBalance = 15000;
    return (
        <main className="balance-page">
            <header className="balance-header">
                <div className="balance-header-top">
                    <img className="balance-header-icon" src="/balance-icon.png" alt="" />
                    <h2>Balance Details</h2>
                    <button
                        className="balance-close"
                        type="button"
                        aria-label="Close balance details"
                        onClick={() => navigate(-1)}
                    >
                        <span aria-hidden="true">&times;</span>
                    </button>
                </div>
            </header>
            <section className="balance-content">
                <h1>Current Balance</h1>
                <h1 className="currentBalance-amount">&#8369;{CurrentBalance}</h1>
            </section>
            <section className="income-expense-summary">
                <Cards 
                    icon="/Income and Expense Arrow Icons.png"
                    value="&#8369;20,000"
                    label="Total Income"
                    tone="total-income"
                />
                <Cards 
                    icon="/Income and Expense Arrow Icons(red).png"
                    value="&#8369;5,750"
                    label="Total Expense"
                    tone="total-expense"
                />
            </section>
            <section className="balance-history">
                <h1>Balance History</h1>
                <ul className="balance-history-list">
                    <li>nigga</li>
                </ul>
            </section>
        </main>
    )
}

export default Balance