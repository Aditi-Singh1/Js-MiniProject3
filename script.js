
function timeInterval(){
    const now = new Date();
    const time = now.toLocaleTimeString('en-US');
    const clock = document.querySelector('#clock');
    clock.innerHTML = time;
}

timeInterval();

setInterval(timeInterval,1000);




