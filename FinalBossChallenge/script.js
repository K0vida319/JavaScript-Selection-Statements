function checkInNow()
{
    let flag = false;
    let passengerName = document.getElementById("passengerName").value;
    passengerAge = document.getElementById("passengerAge").value;
    travelClass = document.getElementById("travelClass").value;
    destination = document.getElementById("destination").value;
    baggageWeight = document.getElementById("baggageWeight").value;

    resultStatus = document.getElementById("resultStatus");
    resultStatus.innerHTML = ``;
    if(passengerName=="")
    {
        flag = true;
        resultStatus.innerHTML += `
            ${flag?`<h3>Check-in Failed</h3>`:``}
            Please enter passenger name.
        `;
        return;
    }
    if(passengerAge<18)
    {
        resultStatus.innerHTML += `
            ${!flag?`<h3>Check-in Failed</h3>`:``}
            Passenger must be 18 or above for this demo.
        `;
        return;
    }

    if(baggageWeight>=15)
    {
        if(baggageWeight<=25){
            resultStatus.innerHTML += `
                <h3>Extra Baggage</h3> <br>
                Your baggage is ${baggageWeight} kg. <br>
                Please pay the additional baggage charge.
            `;
            return;
        }
        else if(baggageWeight<=35){
            resultStatus.innerHTML += `
                <h3>Extra Baggage</h3> <br>
                Your baggage is ${baggageWeight} kg. <br>
                Please visit the baggage counter.

            `;
            return;
        }
        else 
        {
            resultStatus.innerHTML += `
                <h3>Extra Baggage</h3> <br>
                Baggage limit exceeded. <br>
                Please reduce your baggage weight.
            `;
            return;

        }
    }

    if(travelClass!="") 
    {
            resultStatus.innerHTML += `
            ${!flag?`<h3>Check-in Failed</h3>`:``}
        `;
        switch(travelClass)
        {
            case "economy" :   
            case "business" :
            case "firstclass" :
                resultStatus.innerHTML += `
                    <span class="bi-check-circle-fill">CHECK-N SUCCESSFUL</span>
                    <br>
                    Passenger: ${passengerName} <br>
                    Age: ${passengerAge} <br>
                    Destination: ${destination}<br>
                    Travel Class: ${travelClass}<br>
                    Baggage: ${baggageWeight} kg <br>
                    <h3> Have a Safe Journey </h3>
                `;
        
            break;
            
        }
    }
}

function checkInFailed()
{

}