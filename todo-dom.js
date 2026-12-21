function addItem(text) {
  const li = document.createElement("li");
  li.textContent = text;
  document.getElementById("list").appendChild(li);
}
