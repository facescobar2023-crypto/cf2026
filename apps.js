document.getElementById("cfForm").addEventListener("submit", e => {
  e.preventDefault();
  const data = Object.fromEntries(new FormData(e.target));
  data.fecha = new Date().toLocaleString();

  const registros = JSON.parse(localStorage.getItem("feedback2026")) || [];
  registros.push(data);
  localStorage.setItem("feedback2026", JSON.stringify(registros));

  alert("Gracias por responder ❤️");
  e.target.reset();
});
