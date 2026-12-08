function init() {
  var form = document.getElementById("sampleForm");
  form.addEventListener("submit", checkForEmptyFields);
}

window.addEventListener("load", init);

function checkForEmptyFields(e) {
    var errorArea = document.getElementById("errors");
errorArea.className = "hidden";
  var fields = e.currentTarget.querySelectorAll(
    'input[type="text"], input[type="password"]'
  );
  var fieldList = [];

  for (var i = 0; i < fields.length; i++) {
    if (fields[i].value === "") {
      fieldList.push(fields[i].id);
    }
  }

  if (fieldList.length > 0) {
    e.preventDefault();
    var msg = "The following fields can't be empty: " + fieldList.join(", ");
    errorArea.innerHTML = "<p>" + msg + "</p>";
errorArea.className = "visible";
  }
}

