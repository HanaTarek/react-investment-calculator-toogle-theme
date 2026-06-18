import { useState } from "react";

export default function Calculator({MakeChange , initalValues}){

    const [investValues , setinvestValues ] = useState(initalValues);

    function handleChange(event){
        setinvestValues(prev =>{
            return{
                ...prev,
                [event.target.name] :  event.target.value
            }
        }
        );
        MakeChange(event.target.name , event.target.value );
    }
    return(
        <div id="user-input" >

            <div className="input-group">

            <div>
            <label htmlFor="initialInvestment" >Inital Investment</label>
            <input type="text" value={investValues.initialInvestment} name="initialInvestment" onChange={handleChange}></input>
            </div>

            <div>
            <label htmlFor="annualInvestment" >Annual Investment</label>
            <input name="annualInvestment" value={investValues.annualInvestment} onChange={handleChange}></input>
            </div>

            </div>

            <div className="input-group">

            <div>
            <label htmlFor="expectedReturn" >Expected Return</label>
            <input name="expectedReturn" value={investValues.expectedReturn} onChange={handleChange} ></input>
            </div>

            <div>
            <label htmlFor="duration" >Duration</label>
            <input name="duration"  value={investValues.duration} onChange={handleChange} ></input>
            </div>

            </div>
      </div>
    );
}