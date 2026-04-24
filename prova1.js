
// Sistema de Reserva de Hotel

// Função para validar valores (não pode ser <= 0)
function validarValor(valor) {
    return valor > 0;
}

// Entrada inicial
let quartosBasicosDisponiveis = Number(prompt("Digite a quantidade de quartos básicos disponíveis:"));
while (!validarValor(quartosBasicosDisponiveis)) {
    quartosBasicosDisponiveis = Number(prompt("Valor inválido! Digite novamente a quantidade de quartos básicos disponíveis:"));
}

let quartosFamiliaDisponiveis = Number(prompt("Digite a quantidade de quartos família disponíveis:"));
while (!validarValor(quartosFamiliaDisponiveis)) {
    quartosFamiliaDisponiveis = Number(prompt("Valor inválido! Digite novamente a quantidade de quartos família disponíveis:"));
}

const valorDiariaBasico = Number(prompt("Digite o valor da diária do quarto básico:"));
while (!validarValor(valorDiariaBasico)) {
    valorDiariaBasico = Number(prompt("Valor inválido! Digite novamente o valor da diária do quarto básico:"));
}

const valorDiariaFamilia = Number(prompt("Digite o valor da diária do quarto família:"));
while (!validarValor(valorDiariaFamilia)) {
    valorDiariaFamilia = Number(prompt("Valor inválido! Digite novamente o valor da diária do quarto família:"));
}

// Controle do hotel
let quartosBasicosOcupados = 0;
let quartosFamiliaOcupados = 0;
let totalReservas = 0;
let totalArrecadado = 0;

// Função para realizar reserva
function realizarReserva() {
    const tipo = prompt("Digite o tipo de quarto (1 - Básico, 2 - Família):");
    const hospedes = Number(prompt("Digite a quantidade de hóspedes:"));
    const diarias = Number(prompt("Digite a quantidade de diárias:"));

    if (!validarValor(hospedes) || !validarValor(diarias)) {
        alert("Valores inválidos! Retornando ao menu.");
        return;
    }

    if (tipo === "1") {
        if (hospedes > 2) {
            alert("Quarto básico comporta no máximo 2 hóspedes.");
            return;
        }
        if (quartosBasicosDisponiveis > 0) {
            quartosBasicosDisponiveis--;
            quartosBasicosOcupados++;
            const valorReserva = valorDiariaBasico * diarias;
            totalArrecadado += valorReserva;
            totalReservas++;
            alert("Reserva confirmada! Quarto básico. Valor total: R$ " + valorReserva);
        } else {
            alert("Não há quartos básicos disponíveis.");
        }
    } else if (tipo === "2") {
        if (hospedes > 4) {
            alert("Quarto família comporta no máximo 4 hóspedes.");
            return;
        }
        if (quartosFamiliaDisponiveis > 0) {
            quartosFamiliaDisponiveis--;
            quartosFamiliaOcupados++;
            const valorReserva = valorDiariaFamilia * diarias;
            totalArrecadado += valorReserva;
            totalReservas++;
            alert("Reserva confirmada! Quarto família. Valor total: R$ " + valorReserva);
        } else {
            alert("Não há quartos família disponíveis.");
        }
    } else {
        alert("Opção inválida!");
    }
}

// Função para realizar check-out
function realizarCheckOut() {
    const tipo = prompt("Digite o tipo de quarto para check-out (1 - Básico, 2 - Família):");

    if (tipo === "1") {
        if (quartosBasicosOcupados > 0) {
            quartosBasicosDisponiveis++;
            quartosBasicosOcupados--;
            alert("Check-out realizado! Quarto básico liberado.");
        } else {
            alert("Não há quartos básicos ocupados.");
        }
    } else if (tipo === "2") {
        if (quartosFamiliaOcupados > 0) {
            quartosFamiliaDisponiveis++;
            quartosFamiliaOcupados--;
            alert("Check-out realizado! Quarto família liberado.");
        } else {
            alert("Não há quartos família ocupados.");
        }
    } else {
        alert("Opção inválida!");
    }
}

// Função para exibir status do hotel
function exibirStatus() {
    alert(
        "Status do Hotel:\n" +
        "Quartos básicos disponíveis: " + quartosBasicosDisponiveis + "\n" +
        "Quartos básicos ocupados: " + quartosBasicosOcupados + "\n" +
        "Quartos família disponíveis: " + quartosFamiliaDisponiveis + "\n" +
        "Quartos família ocupados: " + quartosFamiliaOcupados + "\n" +
        "Total de reservas: " + totalReservas + "\n" +
        "Total arrecadado: R$ " + totalArrecadado
    );
}

// Loop principal do sistema
let opcao;
do {
    opcao = prompt(
        "Menu:\n" +
        "1 - Realizar reserva\n" +
        "2 - Realizar check-out\n" +
        "3 - Exibir status do hotel\n" +
        "4 - Encerrar sistema\n" +
        "Escolha uma opção:"
    );

    if (opcao === "1") {
        realizarReserva();
    } else if (opcao === "2") {
        realizarCheckOut();
    } else if (opcao === "3") {
        exibirStatus();
    } else if (opcao === "4") {
        alert("Sistema encerrado!\nTotal de reservas: " + totalReservas + "\nTotal arrecadado: R$ " + totalArrecadado);
    } else {
        alert("Opção inválida!");
    }
} while (opcao !== "4");
