const baseUrl = "";

const miembroForm = document.getElementById("miembro-form");
const miembroResp = document.getElementById("miembro-respuesta");

miembroForm.addEventListener("submit", async (e) => {
  e.preventDefault();
  miembroResp.textContent = "";
  miembroResp.className = "";

  const body = {
    nombre: document.getElementById("miembro-nombre").value,
    cedula: document.getElementById("miembro-cedula").value,
    edad: Number(document.getElementById("miembro-edad").value || 0),
    relacion: document.getElementById("miembro-relacion").value,
  };

  try {
    const res = await fetch(baseUrl + "/api/miembros", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(body),
    });

    const data = await res.json();

    if (!res.ok) {
      miembroResp.textContent = "Error: " + (data.error || JSON.stringify(data));
      miembroResp.className = "error";
    } else {
      miembroResp.textContent = "Miembro creado:\n" + JSON.stringify(data, null, 2);
      miembroResp.className = "ok";
      miembroForm.reset();
    }
  } catch (err) {
    miembroResp.textContent = "Error de red: " + err.message;
    miembroResp.className = "error";
  }
});

const habitoForm = document.getElementById("habito-form");
const habitoResp = document.getElementById("habito-respuesta");

habitoForm.addEventListener("submit", async (e) => {
  e.preventDefault();
  habitoResp.textContent = "";
  habitoResp.className = "";

  const body = {
    miembroId: Number(document.getElementById("habito-miembroId").value),
    tipoNombre: document.getElementById("habito-tipoNombre").value,
    cantidad: Number(document.getElementById("habito-cantidad").value),
    fecha: document.getElementById("habito-fecha").value,
  };

  try {
    const res = await fetch(baseUrl + "/api/registros", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(body),
    });

    const data = await res.json();

    if (!res.ok) {
      habitoResp.textContent = "Error: " + (data.error || JSON.stringify(data));
      habitoResp.className = "error";
    } else {
      habitoResp.textContent = "Hábito registrado:\n" + JSON.stringify(data, null, 2);
      habitoResp.className = "ok";
      habitoForm.reset();
    }
  } catch (err) {
    habitoResp.textContent = "Error de red: " + err.message;
    habitoResp.className = "error";
  }
});