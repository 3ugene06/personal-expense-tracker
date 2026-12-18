import { useNavigate } from 'react-router'
import './Balance.css'

function Balance() {
    const navigate = useNavigate();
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
            </section>
        </main>
    )
}

export default Balance