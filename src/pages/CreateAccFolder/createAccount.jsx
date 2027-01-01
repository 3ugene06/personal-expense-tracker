import './createAccount.css';
import Title from '../../components/Title/Title';
function createAccount({onBack}){
    return(
        <div className="createAccount-wholeContent">
            <header>
                <Title page="create-account" />
            </header>
            <main>
                <button type="button" onClick={onBack}>⬅ Back to Login</button>
            </main>
        </div>
    )
}

export default createAccount;