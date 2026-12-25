function renderList(items) {
  const ul = document.getElementById("list");
  ul.innerHTML = items.map((i) => `<li>${i}</li>`).join("");
}
renderList(["One", "Two", "Three"]);
