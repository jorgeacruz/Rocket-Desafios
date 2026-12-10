import dayjs from "dayjs";
import { apiConfig } from "./api-config";

export async function scheduleFetchByDay({ date }) {
  // faz requisição p/ enviar dados
  try {
    //busca dados na api
    const response = await fetch(`${apiConfig.baseURL}/schedules`);

    // converte para JSON
    const data = await response.json();

    //filtra os agendaemnto pelo dia selecionado
    const dailySchedules = data.filter((schedules) =>
      dayjs(date).isSame(schedules.when, "day"),
    );

    return dailySchedules;
  } catch (error) {
    console.log(error);
    alert("Não foi possivel buscar os agendamendo do dia selecionado");
  }
}
