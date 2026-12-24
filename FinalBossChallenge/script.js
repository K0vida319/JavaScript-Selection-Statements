function checkInNow()
{
    passengerName = document.getElementById("passengerName").value;
    passengerAge = document.getElementById("passengerAge").value;
    travelClass = document.getElementById("travelClass").value;
    destination = document.getElementById("destination").value;
    baggageWeight = document.getElementById("baggageWeight").value;

    if(passengerName==null)
    {
        alert("Invalid Name!!");
        document.getElementById("resultStatus").innerHTML += `
        <br>
        Please enter passenger name.`;
        return;
    }
    if(passengerAge<18)
    {
        alert("Passenger must be 18 or above for this demo.")
        document.getElementById("resultStatus").innerHTML += `
        Passenger must be 18 or above for this demo.
        `;
    }
    alert(passengerAge+" "+passengerName+" "+travelClass);
}

function checkInFailed()
{

}