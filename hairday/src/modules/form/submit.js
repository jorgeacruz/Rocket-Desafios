import dayjs from "dayjs";

const form = document.querySelector("form");
const selectedDate = document.getElementById("date");
const clientName = document.getElementById("client");

// data atual para input
const inputToday = dayjs(new Date()).format("YYYY-MM-DD");

// carrega a data atual
selectedDate.value = inputToday;
selectedDate.min = inputToday;

// previne recarregar form
form.onsubmit = (event) => {
  event.preventDefault();

  try {
    // recupera nome cliente
    const name = clientName.value.trim();
    console.log(name);

    if (!name) {
      return alert("Informe seu nome");
    }

    // recupera hora selecionada
    const hourSelected = document.querySelector(".hour-selected");

    if (!hourSelected) {
      return alert("Informe a hora");
    }

    // recuperar somente a hora
    const [hour] = hourSelected.innerText.split(":");

    //inserir a hora a data
    const when = dayjs(selectedDate.value).add(hour, "hour");

    //gera id
    const id = new Date().getTime();
    console.log({
      id,
      name,
      when,
    });
  } catch (error) {
    alert("Não foi possivel agendar");
    console.log(error);
  }
};
