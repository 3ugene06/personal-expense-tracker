
import './Cards.css'


function Cards({ icon, value, label, tone }) {
    return (
        <article className={`summary-card ${tone}`}>
            <img src={icon} alt={label} />
            <h3>{value}</h3>
            <p>{label}</p>
        </article>
    )
}

export default Cards