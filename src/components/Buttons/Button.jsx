
import './Button.css';

function Button({ label, icon, type, onClick }) {
    return (
        <button type="button" className={`btn btn-${type}`} onClick={onClick}>
            {icon && <span aria-hidden="true">{icon}</span>}
            <span>{label}</span>
        </button>
    );
}

export default Button;