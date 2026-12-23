document.getElementById("form").addEventListener("submit", (e) => {
  const email = e.target.email.value;
  if (!email.includes("@")) {
    e.preventDefault();
    alert("Invalid email");
  }
});
