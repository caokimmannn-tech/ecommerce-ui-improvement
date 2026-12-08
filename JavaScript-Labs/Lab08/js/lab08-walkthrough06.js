var stringOne = new String("Test");
var stringTwo = "Test";
var stringThree = "Test";
var stringFour = new String("Test");

document.write("<br>typeof stringOne=" + typeof stringOne);
document.write("<br>typeof stringThree=" + typeof stringThree);

if (stringOne == stringTwo) {
  document.write("<br>stringOne == stringTwo");
}

if (stringOne == stringFour) {
  document.write("<br>stringOne == stringFour");
}

if (stringOne === stringTwo) {
  document.write("<br>stringOne === stringTwo");
}

if (stringTwo === stringThree) {
  document.write("<br>stringTwo === stringThree");
}

if (stringTwo === stringFour) {
  document.write("<br>stringTwo === stringFour");
}
var dateOne = new Date();
document.write("<p>" + dateOne + "</p>");

document.write(Math.PI + "<br>");
document.write(Math.sqrt(4) + "<br>");
document.write(Math.random() + "<br>");

