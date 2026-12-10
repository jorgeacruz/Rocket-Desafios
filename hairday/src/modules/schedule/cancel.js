import { scheduleDays } from "./load.js";
import { scheduleCancel } from "../../services/schedule-cancel.js";
const periods = document.querySelectorAll(".period");

//gerar evento de click para cada lista
periods.forEach((period) => {
  //captura evento de click
  period.addEventListener("click", async (event) => {
    if (event.target.classList.contains("cancel-icon")) {
      //obtem elementoclicado
      const item = event.target.closest("li");

      // seleciona o agendamento para remover
      const { id } = item.dataset;

      //  verifica id selecionado
      if (id) {
        const isConfirm = confirm(
          "Tem certeza que deseja cancelar este agendamento?",
        );

        // confirma user deseja cancelar
        if (isConfirm) {
          // faz requisição para cancel na API
          await scheduleCancel({ id });
          // recarrega os agendamentos
          scheduleDays();
        }
      }
    }
  });
});
