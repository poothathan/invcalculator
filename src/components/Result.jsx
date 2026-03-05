import {calculateInvestmentResults,formatter} from "../util/investment.js"

export default function Result({userInput}){
    const finalResult = calculateInvestmentResults(userInput);
    const initialInvestment = 
        finalResult[0].valueEndOfYear-finalResult[0].interest-finalResult[0] .annualInvestment
    

    return <table id="result">
        <thead>
            <tr>
                <th>year</th>
                <th>Investment Value</th>
                <th>Interest (year)</th>
                <th>Total intrest</th>
                <th>Invest Capital</th>
            </tr>
        </thead>
        <tbody>
            {finalResult.map(yearDate =>{
                const totalinterest =yearDate.valueEndOfYear - yearDate.annualInvestment*yearDate.year - initialInvestment;
                const totalAmountInvested = yearDate.valueEndOfYear-totalinterest;
                return(
                    <tr key={yearDate.year}>
                        <td>{yearDate.year}</td>
                        <td>{formatter.format(yearDate.year)}</td>
                        <td>{formatter.format(yearDate.interest)}</td>
                        <td>{formatter.format(totalinterest)}</td>
                        <td>{formatter.format(totalAmountInvested)}</td>
                    
                    </tr>
                )
          })}
        </tbody>
    </table>

        }