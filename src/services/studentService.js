const dummyData = {
  materias: ["Matemática", "Português", "História", "Física"],
  boletim: { "Matemática": 8, "Português": 9, "História": 7, "Física": 8 }
};

function getMaterias(alunoId) { return dummyData.materias; }
function getBoletim(alunoId) { return dummyData.boletim; }

module.exports = { getMaterias, getBoletim };
