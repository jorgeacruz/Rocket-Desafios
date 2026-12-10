import { scheduleDays } from "../schedule/load";
// seleciona input data
const selectedDate = document.getElementById("date");

// recarrega a lista de horarios quando o input de data mudar
selectedDate.onchange = () => scheduleDays();
