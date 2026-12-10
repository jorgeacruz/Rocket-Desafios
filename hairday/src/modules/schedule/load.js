import { hoursLoad } from "../form/hours-load.js";

// seleciona o input de data
const selectedDate = document.getElementById("date");

export function scheduleDays() {
  // obtem a data do input
  const date = selectedDate.value;

  // renderiza horas disponiveis
  hoursLoad({ date });
}
