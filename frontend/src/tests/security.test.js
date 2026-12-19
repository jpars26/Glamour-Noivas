// Garante que as regras do banco e o formulário continuam com os mesmos limites.
test("firestore.rules aceita exatamente as ocasiões do formulário", () => {
  const fs = require("fs");
  const path = require("path");
  const { OCCASIONS } = require("../components/ScheduleForm");
  const rules = fs.readFileSync(path.resolve(__dirname, "../../../firestore.rules"), "utf8");
  const list = rules.match(/d\.ocasiao in \[([^\]]+)\]/)[1].match(/'([^']+)'/g).map((item) => item.slice(1, -1));
  expect(list.sort()).toEqual([...OCCASIONS].sort());
});
