var transitionTimer;

function simpleHandler() {
  var content = document.getElementById("content");

  clearTimeout(transitionTimer);

  if (btn.textContent === "Hide") {
    btn.textContent = "Show";
    content.className = "makeItDisappear";

    transitionTimer = setTimeout(function () {
      content.style.display = "none";
    }, 1000);
  } else {
    btn.textContent = "Hide";
    content.style.display = "block";

    transitionTimer = setTimeout(function () {
      content.className = "makeItNormal";
    }, 500);
  }
}

var btn = document.getElementById("testButton");
btn.addEventListener("click", simpleHandler);

