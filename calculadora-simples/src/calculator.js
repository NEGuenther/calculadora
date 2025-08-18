class Calculator {
    constructor(displayId) {
        this.display = document.getElementById(displayId);
        this.clear();
    }

    appendNumber(number) {
        if (this.shouldReset) {
            this.expression = "";
            this.shouldReset = false;
        }
        this.expression += number;
        this.display.value = this.expression;
    }

    setOperation(operation) {
        if (this.expression === "") return;
        // Evita operadores duplicados
        if (/[+\-*/]$/.test(this.expression)) {
            this.expression = this.expression.slice(0, -1);
        }
        this.expression += operation;
        this.display.value = this.expression;
        this.shouldReset = false;
    }

    calculate() {
        try {
            // Avalia a expressão usando eval de forma segura
            const result = Function('"use strict";return (' + this.expression + ')')();
            this.display.value = result;
            this.expression = result.toString();
            this.shouldReset = true;
        } catch {
            this.display.value = "Erro";
            this.expression = "";
            this.shouldReset = true;
        }
    }

    clear() {
        this.display.value = "0";
        this.expression = "";
        this.shouldReset = false;
    }

    deleteLast() {
        if (this.shouldReset) {
            this.clear();
            return;
        }
        this.expression = this.expression.slice(0, -1);
        this.display.value = this.expression || "0";
    }

    toggleSign() {
        if (this.expression === "") return;

        // Encontra o último número na expressão
        const match = this.expression.match(/(-?\d+\.?\d*)$/);
        if (match) {
            const number = match[0];
            const toggled = number.startsWith('-') ? number.slice(1) : '-' + number;
            this.expression = this.expression.slice(0, -number.length) + toggled;
            this.display.value = this.expression;
        }
    }
}

const calculator = new Calculator('display');