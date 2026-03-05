import { useState } from "react";

export default function Input({onChange,userInput}){
   

    return(
        <section id="user-input">
            <div id="user-input label">
                <p>
                <lable>Initial investment</lable>
                <input type="number" 
                value={userInput.initialInvestment} onChange={(event) => onChange("initialInvestment" , event.target.value)} />
                </p>

                <p>
                <lable>Anual investment</lable>
                <input type="number" value={userInput.annualInvestment} onChange={(event) => onChange("annualInvestment" , event.target.value)} />
                </p>
            </div>
            <div className="input-group">
               <p>
                <lable>Expected Return</lable>
                <input type="number" value={userInput.expectedReturn} onChange={(event) => onChange("expectedReturn" , event.target.value)} />
                </p>

                <p>
                <lable>Duration</lable>
                <input type="number" value={userInput.duration} onChange={(event) => onChange("duration" , event.target.value)} />
                </p>
            </div>

        </section>
    )
}