

let button = document.querySelectorAll("button");
for (let i = 0; i < button.length; i++) {
  button[i].addEventListener("click", function () {
    let buttonOnClick = this.textContent;
    playSound(buttonOnClick);
    animate(buttonOnClick);
  });
}

document.addEventListener("keypress", function (event) {
    //play sound
    playSound(event.key);
    //animation
    animate(event.key);
    

});

function playSound(key) {
  switch (key) {
    case "w":
      let w = new Audio("/Music/crash.mp3");
      w.play();
      break;
    case "a":
      let a = new Audio("/Music/kick-bass.mp3");
      a.play();
      break;
    case "s":
      let s = new Audio("/Music/snare.mp3");
      s.play();
      break;
    case "d":
      let d = new Audio("/Music/tom-1.mp3");
      d.play();
      break;
    case "j":
      let j = new Audio("/Music/tom-2.mp3");
      j.play();
      break;
    case "k":
      let k = new Audio("/Music/tom-3.mp3");
      k.play();
      break;
    case "l":
      let l = new Audio("/Music/tom-4.mp3");
      l.play();
      break;
    default:
      console.log(key);
  }
}

function animate(currentKey){
    let activeButton = document.querySelector("."+currentKey);
    activeButton.classList.add("pressed");
    setTimeout(function(){
        activeButton.classList.remove("pressed");
    },100);
}