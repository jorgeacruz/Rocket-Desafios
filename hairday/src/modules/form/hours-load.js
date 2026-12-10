import dayjs from "dayjs";
import { openingHours } from "../../utils/open-hours.js";
import { hoursClick } from "./hours-click.js";
import { scheduleFetchByDay } from "../../services/schedule-fetch-by-day.js";
const hours = document.getElementById("hours");

export function hoursLoad({ date, dailySchedules }) {
  // percorre todos os horários
  const opening = openingHours.map((hour) => {
    // limpar lista de horarios
    hours.innerHTML = "";

    // Obtem lista de todos horarios ocupados
    const unavailablesHours = dailySchedules.map((schedule) =>
      dayjs(schedule.when).format("HH:mm"),
    );

    //recupera horas
    const [sheduleHour] = hour.split(":");

    // adiciona hora na data e verifica se esta no passado
    const isHourPast = dayjs(date).add(sheduleHour, "hour").isBefore(dayjs());
    const available = !unavailablesHours.includes(hour) && !isHourPast;

    // define se o horário esta disponivel
    return {
      hour,
      available,
    };
  });

  // renderizar horarios
  opening.forEach(({ hour, available }) => {
    const li = document.createElement("li");

    li.classList.add("hour");
    li.classList.add(available ? "hour-available" : "hour-unavailable");

    li.textContent = hour;

    if (hour === "9:00") {
      hourHeaderAdd("Manhã");
    } else if (hour === "13:00") {
      hourHeaderAdd("Manhã");
    } else if (hour === "18:00") {
      hourHeaderAdd("Noite");
    }

    hours.append(li);
  });

  //adiciona evento de click nos horaios disponiveis
  hoursClick();
}

function hourHeaderAdd(title) {
  const header = document.createElement("li");
  header.classList.add("hour-period");
  header.textContent = title;

  hours.append(header);
}
