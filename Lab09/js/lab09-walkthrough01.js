var msg = document.getElementById("msgArea");
msg.value = "here is some text";
document.getElementById("pageTitle").innerHTML = "Even newer title";
msg.value = document.getElementById("first").innerHTML;
msg.value = document.getElementById("first").innerText;
msg.value = "My class is " + msg.getAttribute("class");
var elem = document.getElementsByTagName("textarea");
elem[0].value = "selected by tag name";