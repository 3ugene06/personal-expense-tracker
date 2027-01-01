import './Title.css'


function Title({page}){
    return(
        <h1 className={`title-${page}`}>Personal Expense <br />Tracker</h1>
    )
}


export default Title