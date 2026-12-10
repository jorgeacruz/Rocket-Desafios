import { hoursLoad } from "../form/hours-load.js";
import { scheduleFetchByDay } from "../../services/schedule-fetch-by-day.js";
import { scheduleShow } from "../schedule/show.js";

// seleciona o input de data
const selectedDate = document.getElementById("date");

export async function scheduleDays() {
  // obtem a data do input
  const date = selectedDate.value;

  // busca na api o agendamento
  const dailySchedules = await scheduleFetchByDay({ date });

  // exibir os agendamentos
  scheduleShow({ dailySchedules });

  // renderiza horas disponiveis
  hoursLoad({ date, dailySchedules });
}
