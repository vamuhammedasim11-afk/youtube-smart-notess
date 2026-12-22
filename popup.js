document.getElementById("save").onclick = function(){
  let n = document.getElementById("note").value;
  let time = new Date().toLocaleTimeString();
  document.getElementById("list").innerHTML += "<br>" + time + " - " + n;
  document.getElementById("note").value = "";
}
