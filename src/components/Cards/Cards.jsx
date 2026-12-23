
import './Cards.css'


function Cards({ icon, value, label, tone }) {
    return (
        <article className={`summary-card ${tone}`}>
            <img src={icon} alt={label} />
            {tone === 'total-income' || tone === 'total-expense' ? (
                <div className="cad-text">
                  <p>{label}</p>
                  <h3>{value}</h3>
                </div>
                ): (
                    <>
                        <h3>{value}</h3>
                        <p>{label}</p>
                    </>
                )}
                
            
        </article>
    )
}

export default Cards