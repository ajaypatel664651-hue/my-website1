import {
    auth,
    database,
    authReady,
    signInWithEmailAndPassword,
    signOut,
    onAuthStateChanged,
    ref,
    set,
    onValue
} from './js/api.js';

authReady.then(() => {
    onAuthStateChanged(auth, (user) => {
        if (user) {
            console.log("Authenticated:", user.email);

            // Show dashboard
            document.getElementById("login_section").style.display = "none";
            document.getElementById("dashboard").style.display = "block";
        } else {
            console.log("Not authenticated");

            // Show login page
            document.getElementById("login_section").style.display = "block";
            document.getElementById("dashboard").style.display = "none";
        }
    });

}).catch(error => {
    console.error("Authentication initialization error:", error);
});

document.getElementById("minutes_text").innerHTML = 0;
document.getElementById("seconds_text").innerHTML = 59;

function read_auth_state(user) {
  if (user) {
    console.log("AUTHENTICATED:", user.email);
  } else {
    console.log("USER NOT LOGGED IN");
  }
}
// Monitor login status
const check_login_status = onAuthStateChanged(auth, read_auth_state);

// LOGIN
window.login = async function () {
    const email = document.getElementById("email").value.trim();
    const password = document.getElementById("password").value;
    const status = document.getElementById("login_status");

    if (!email || !password) {
        status.style.color = "red";
        status.innerHTML = "Enter email and password";
        return;
    }

    status.style.color = "blue";
    status.innerHTML = "Logging in...";

    try {
        await authReady;
        const result = await signInWithEmailAndPassword(
            auth,
            email,
            password
        );

        status.style.color = "green";
        status.innerHTML =
            "✓ Login Successful! Welcome " + result.user.email;

        console.log("LOGIN SUCCESS:", result.user.email);
        const user = auth.currentUser;
        console.log(user.uid);

    } catch (error) {
        status.style.color = "red";
        status.innerHTML = "Login Failed: " + error.code;
        console.error("LOGIN ERROR:", error.code, error.message);

    }
};


// LOGOUT
window.logout = async function () {
    const status = document.getElementById("login_status");
    try {
        await signOut(auth);
        status.style.color = "blue";
        status.innerHTML = "Logout successful";
        console.log("Logged out");

    } catch (error) {
        status.style.color = "red";
        status.innerHTML = "Logout failed";
        console.error("LOGOUT ERROR:", error);
    }
};



const ledDot = document.getElementById("led_ui_status");
const ledText = document.getElementById("led_ui_text");

const powerDot = document.getElementById("power_ui_status");
const powerText = document.getElementById("power_ui_text");

const relayRef = ref(database, "devices/relay1");

function update_led_UI(isOn) {
  if (isOn) {
    ledDot.className = "led led-on"; // Or "led led-green"
    ledText.textContent = "LED ON";
    
    powerDot.className = "led led-on"; // Or "led led-green"
    powerText.textContent = "POWER ON";

    lock_button("led_on_press");
  } else {
    ledDot.className = "led led-off";
    ledText.textContent = "LED OFF";
    
    powerDot.className = "led led-off";
    powerText.textContent = "POWER OFF";

    unlock_button("led_on_press");
  }
}



// LED ON
window.led_ON = async function () {
    try {
        await set(ref(database, "devices/relay1"), true);
        update_led_UI(true);
        console.log("LED ON command sent");
        start_timer();
    } catch (error) {
        console.error("LED ON error:", error);
    }
};

// LED OFF
window.led_OFF = async function () {
    try {
        await set(ref(database, "devices/relay1"), false);
        update_led_UI(false);
        console.log("LED OFF command sent");
        count = 0;
    } catch (error) {
        console.error("LED OFF error:", error);
    }
};

function read_led_status(snapshot) {
  const led_status = snapshot.val();
  console.log("DATABASE LED STATUS:", led_status);
  update_led_UI(led_status);
}

let count;
let timer;
let seconds
let minutes;

function start_timer() 
{
    seconds = Number(document.getElementById("timer_seconds").value);
    minutes = Number(document.getElementById("timer_minutes").value);
    count = (minutes*60) + seconds;
    timer = setInterval(countdown, 1000);
}

function countdown() 
{
    document.getElementById("minutes_text").innerHTML = Math.floor(count / 60);
    document.getElementById("seconds_text").innerHTML = count % 60;
    console.log(count);
    count--;
    if (count < 0) 
    {
        clearInterval(timer);
        console.log("Timer Stopped!");
        window.led_OFF();
    }
}

// LOCK BUTTON
function lock_button(button_id) {
    document.getElementById(button_id).disabled = true;
}

// UNLOCK BUTTON
function unlock_button(button_id) {
    document.getElementById(button_id).disabled = false;
}


