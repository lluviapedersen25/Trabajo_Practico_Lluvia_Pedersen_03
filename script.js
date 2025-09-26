function toggleAll(btn) {
  if (btn.classList.contains("off")) {
    btn.classList.remove("off");
    btn.classList.add("on");
    btn.textContent = "ON";
  } else {
    btn.classList.remove("on");
    btn.classList.add("off");
    btn.textContent = "OFF";
  }


  const buttons = document.querySelectorAll(".button");
  const anyOn = Array.from(buttons).some(button =>
    button.classList.contains("on")
  );


  const ninjaImgs = document.querySelectorAll("#contenedor-ninjas img");
  ninjaImgs.forEach(img => {
    img.style.display = anyOn ? "inline" : "none";
  });
}


function hide(element) {
  element.style.display = "none";
}
