// Classe principal da calculadora
class Calculator {
    // Construtor: recebe o id do display e inicializa a calculadora
    constructor(displayId) {
        // Referência ao campo de exibição dos resultados
        this.display = document.getElementById(displayId);
        // Inicializa os valores
        this.clear();
    }

    // Adiciona um número ou caractere à expressão
    appendNumber(number) {
        // Se deve resetar, limpa a expressão antes de adicionar
        if (this.shouldReset) {
            this.expression = "";
            this.shouldReset = false;
        }
        // Adiciona o número à expressão
        this.expression += number;
        // Atualiza o display
        this.display.value = this.expression;
    }

    // Adiciona um operador à expressão
    setOperation(operation) {
        // Não faz nada se a expressão estiver vazia
        if (this.expression === "") return;
        // Evita operadores duplicados no final da expressão
        if (/[+\-*/]$/.test(this.expression)) {
            this.expression = this.expression.slice(0, -1);
        }
        // Adiciona o operador
        this.expression += operation;
        // Atualiza o display
        this.display.value = this.expression;
        // Não reseta após operador
        this.shouldReset = false;
    }

    // Calcula o resultado da expressão
    calculate() {
        try {
            // Avalia a expressão matemática de forma segura
            const result = Function('"use strict";return (' + this.expression + ')')();
            // Mostra o resultado no display
            this.display.value = result;
            // Atualiza a expressão para permitir novos cálculos
            this.expression = result.toString();
            // Marca para resetar na próxima entrada
            this.shouldReset = true;
        } catch {
            // Em caso de erro, mostra "Erro" e reseta
            this.display.value = "Erro";
            this.expression = "";
            this.shouldReset = true;
        }
    }

    // Limpa o display e a expressão
    clear() {
        this.display.value = "0";
        this.expression = "";
        this.shouldReset = false;
    }

    // Remove o último caractere da expressão
    deleteLast() {
        // Se deve resetar, apenas limpa tudo
        if (this.shouldReset) {
            this.clear();
            return;
        }
        // Remove o último caractere
        this.expression = this.expression.slice(0, -1);
        // Atualiza o display, mostra "0" se vazio
        this.display.value = this.expression || "0";
    }

    // Troca o sinal do último número digitado
    toggleSign() {
        // Não faz nada se expressão estiver vazia
        if (this.expression === "") return;

        // Encontra o último número na expressão usando regex
        const match = this.expression.match(/(-?\d+\.?\d*)$/);
        if (match) {
            const number = match[0];
            // Inverte o sinal
            const toggled = number.startsWith('-') ? number.slice(1) : '-' + number;
            // Substitui o número na expressão
            this.expression = this.expression.slice(0, -number.length) + toggled;
            // Atualiza o display
            this.display.value = this.expression;
        }
    }
}

// Instancia global da calculadora, usada pelos botões no HTML
const calculator = new Calculator('display');