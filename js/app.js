// code for advent calendar
const secretCode = "ADVENT2027";
const STORAGE_KEY = "advent2027_opened";

// unlock calendar w code 
const passwordScreen = document.getElementById("password-screen");
const passwordInput  = document.getElementById("password-input");
const passwordBtn    = document.getElementById("password-btn");
const passwordError  = document.getElementById("password-error");
const calendarScreen = document.getElementById("calendar-screen");

function unlock(){
    if (passwordInput.trim() === secretCode){
        passwordScreen.hidden = true
        calendarScreen.hidden = false
        openCalendar()
    } else {
        passwordScreen.hidden = false
        passwordInput.value = ""
        passwordInput.focus()
    }
}
passwordBtn.addEventListener("click", unlock);
passwordInput.addEventListener("keydown", e => { if (e.key === "Enter") unlock(); });

//