import './Dashboard.css'
import Cards from '../../components/Cards/Cards.jsx'
import Button from '../../components/Buttons/Button.jsx'
import {Link} from 'react-router'
function Dashboard() {
    return (
        <div className="dashboard">
            <header className="dashboard-header">
                <h1>Hello!</h1>
                <h2>Here's your summary</h2>
            </header>
            <section className="summary-grid" aria-label="Expense summary">
                <Link className="balance-link" to ="/balance">
                    <Cards
                        icon="/balance-icon.png"
                        value="P15,000"
                        label="Balance"
                        tone="balance"
                    />
                </Link>
                <div className="summary-card-cell">
                    <Cards
                        icon="/income-icon.png"
                        value="P20,000"
                        label="Income"
                        tone="income"
                    />
                </div>
                <div className="summary-card-cell">
                    <Cards
                        icon="/expenses-icon.png"
                        value="P5,000"
                        label="Expenses"
                        tone="expenses"
                    />
                </div>
                <div className="summary-card-cell">
                    <Cards
                        icon="/transactions-icon.png"
                        value="12"
                        label="Transactions"
                        tone="transactions"
                    />
                </div>
            </section>
            <div className="dashboard-action">
                <Button
                    label="Add Transaction"
                    icon="+"
                    type="addTransaction"
                />
            </div>
        </div>
    )
}

export default Dashboard