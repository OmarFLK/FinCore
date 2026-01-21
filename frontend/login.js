document.getElementById("loginBtn").onclick = () => {
  const user = document.getElementById("user").value;
  const pass = document.getElementById("pass").value;
  const error = document.getElementById("error");

  if (user === "admin" && pass === "admin") {
    window.location.href = "index.html";
  } else {
    error.style.display = "block";
  }
};
