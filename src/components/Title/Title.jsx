import './Title.css'


function Title({page}){
    return(
        <h1 className={`title-${page}`}>
            {page ==='create-account' ?(
                <> Personal <br /> Expense Tracker</>
            ):(
                <>Personal Expense <br />Tracker</>
            )}
        </h1>
    )
}


export default Title