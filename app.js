const express = require("express");
const path = require("path");
const hbs = require("hbs");

const app = express();
const PORT = 3000;

app.use(express.static(path.join(__dirname, "public")));

app.set("view engine", "hbs");

hbs.registerPartials(__dirname + "/views/partials");

hbs.registerHelper("priorityClass", function (priority) {
  if (priority === "alta") {
    return "priority-high";
  } else if (priority === "media") {
    return "priority-medium";
  } else {
    return "priority-low";
  }
});

app.get("/perfil", (req, res) => {
  res.render("perfil", {
    nombre: "Ana",
    profesion: "Desarrolladora Web",
  });
});
app.get("/dashboard", (req, res) => {
  const data = {
    user: {
      name: "Carlos",
      isAdmin: true,
    },
    projects: [
      {
        name: "API GATEAWAY",
        isCompleted: false,
        tasks: [
          { description: "Diseñar endpoints", priority: "alta" },
          { description: "Implementar JWT", priority: "alta" },
          { description: "Crear documentación", priority: "media" },
        ],
      },
      {
        name: "REFACTOR DEL FRONTEND",
        isCompleted: true,
        tasks: [
          { description: "Migrar a React 18", priority: "baja" },
          { description: "Actualizar dependencias", priority: "baja" },
        ],
      },
      {
        name: "BASE DE DATOS",
        isCompleted: false,
        tasks: [],
      },
    ],
  };

  res.render("dashboard", data);
});

app.listen(PORT, () => {
  console.log(`El servidor está corriendo en http://localhost:${PORT}`);
});
