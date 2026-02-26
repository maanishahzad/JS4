h//Data Types:
// string
// number
// boolean
// array
// object
// function
// undefined
// null


const toastifyError = (msg) => {
    Toastify({
        text: msg,
        duration: 3000,
        gravity: "top",
        position: "left",
        backgroundColor: "linear-gradient(to right, #ff5f6d, #ffc371)",
        close: true
    }).showToast();
}

let students = ["Kashif", "Jameel", "Usman", "Irfan", "Wahid"]

// Disable Button
function disable() {
    let search = document.getElementById("textDisable").value;
    let btn = document.getElementById("btnDisable");
    let disableText = document.getElementById("textDisable");
    
    
    if (!search) {
        alert("Enter Your Name");
        return;
    }
    
   
    btn.disabled = true;
    disableText.disabled = true;

    // Capatailze and show
    document.getElementById("welcome").innerHTML = "<h1 style='text-transform: capitalize'>" + 'Welcome ' + search + "!" + "</h1>"
}




// Convert to Lower Case   
function lowerCase() {
    let inputText = document.getElementById("input").value;
    let lowerCase = inputText.toLowerCase();
    if (inputText === "") {
        toastifyError("Enter Text");
        return
    }
    document.getElementById("output").innerHTML = lowerCase;
}

// Convert to Uppter Case   
function upperCase() {
    let inputText = document.getElementById("input").value;
    let upperCase = inputText.toUpperCase();
    if (inputText === "") {
        toastifyError("Enter Text");
        return
    }
    document.getElementById("output").innerHTML = upperCase;
}

// Capitalize   
function capitalize() {
    let inputText = document.getElementById("input").value;
    let capitalize = '<span style="text-transform: capitalize">' + inputText + '</span>';
    if (inputText === "") {
        toastifyError("Enter Text");
        return
    }
    document.getElementById("output").innerHTML = capitalize;
}

// Print Cities
let cities = ["Karachi", "Lahore", "Islamabad", "Peshawar", "Multan", "Faisalabad", "Sailkot"]

function printCities() {
    document.getElementById("output").innerText = cities    
    console.log('Cities', cities)
}





// Clear Input / Output
function clearInput() {
    document.getElementById("input").value = ""
}

function clearOutput() {
    document.getElementById("output").innerText = ""
}