import { useNavigate } from 'react-router'
import './Balance.css'
import Cards from '../../components/Cards/Cards.jsx'

function Balance() {
    const navigate = useNavigate();
    let CurrentBalance = 15000;
    let transactionTitle ="Monthly Allowance";
    let transactionDate ="December 22, 2026";
    const transactionTypes =['Income','Expense'];
    const transactionType = transactionTypes[0];
    const isIncome = transactionType === 'Income';
    let addedBalance = 20000;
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
                <div className="balance-history-header">
                    <h1>Balance History</h1>
                    <div className="options">
                        <select id="Months">
                            <option value="January">January</option>
                            <option value="February">February</option>
                            <option value="March">March</option>
                            <option value="April">April</option>
                            <option value="May">May</option>
                            <option value="June">June</option>
                            <option value="July">July</option>
                            <option value="August">August</option>
                            <option value="September">September</option>
                            <option value="October">October</option>
                            <option value="November">November</option>
                            <option value="December">December</option>
                        </select>
                        <select id="Year">
                            <option value="2026">2026</option>
                            <option value="2027">2027</option>
                            <option value="2028">2028</option>
                            <option value="2029">2029</option>
                            <option value="2030">2030</option>
                            <option value="2031">2031</option>
                            <option value="2032">2032</option>
                            <option value="2033">2033</option>
                            <option value="2034">2034</option>
                            <option value="2035">2035</option>
                            <option value="2036">2036</option>
                        </select>
                    </div>
                </div>
                <ul className="balance-history-list">
                    <li>
                        <div className="title-date-type-section">
                            <h1>{transactionTitle}</h1>
                            <p>{transactionDate}·{transactionType}</p>
                        </div>
                        <div className="balancePlus-minus">
                            <h1 className={isIncome ? 'balance-added':'balance-reduced'}>
                                {isIncome ? '+' : '-'}&#8369;{addedBalance}
                            </h1>
                            <p>Balance:&#8369;20,000</p>
                        </div>
                    </li>
                </ul>
            </section>
        </main>
    )
}

export default Balance