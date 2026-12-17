import Button from "../../components/Buttons/Button.jsx";
import {useNavigate} from 'react-router'
import './Balance.css'

function Balance(){
    const navigate = useNavigate();
    return(
        <div className="balance">
            <Button
                label="Back"
                icon="←"
                type="Back"
                onClick={() => navigate(-1)}
            />
            <h1>Current Balance</h1>
        </div>
    )
}

export default Balance