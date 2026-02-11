let homeScore =document.getElementById("home-score");
let guestScore =document.getElementById("guest-score");

let plusOneHome = document.getElementById("plus-one-home");
let plusTwoHome = document.getElementById("plus-two-home");
let plusThreeHome = document.getElementById("plus-three-home");

let plusOneGuest = document.getElementById("plus-one-guest");
let plusTwoGuest = document.getElementById("plus-two-guest");
let plusThreeGuest = document.getElementById("plus-three-guest");

let countHome = 0;
let countGuest = 0;
function plus1Home() {
    countHome += 1;
    homeScore.textContent = countHome;
    }
function plus2Home() {
    countHome += 2;
    homeScore.textContent = countHome;
    }
function plus3Home() {
    countHome += 3;
    homeScore.textContent = countHome;
    }
function plus1Guest() {
    countGuest += 1;
    guestScore.textContent = countGuest;
    }
function plus2Guest() {
    countGuest += 2;
    guestScore.textContent = countGuest;
    }
function plus3Guest() {
    countGuest += 3;
    guestScore.textContent = countGuest;
    }