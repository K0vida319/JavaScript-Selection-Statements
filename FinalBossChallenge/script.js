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
        <h3></h3>`;
        return;
    }
    else
    {

    }
    alert(passengerAge+" "+passengerName+" "+travelClass);
}

function checkInFailed()
{

}