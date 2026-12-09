

import './InputFields.css'

function InputFields(){
    return(
       <div className="input-fields">
            <input type="email" placeholder="Email Address" id="email"></input>
            <input type="password" placeholder="Password" id="password"></input>
       </div>
    )
}

export default InputFields