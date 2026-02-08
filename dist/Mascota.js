"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.Mascota = void 0;
class Mascota {
    constructor(nombre) {
        this.nombre = nombre;
        this.hambre = 50;
        this.energia = 50;
        this.estadoA = "normal";
        this.vivo = true;
    }
    comer(comida) {
        if (!this.vivo) {
            console.log("Esta muerto, no puede comer");
            return;
        }
        switch (comida) {
            case "manzana":
                this.hambre -= 20;
                this.energia += 5;
                break;
            case "carne":
                this.hambre -= 30;
                this.energia += 10;
                break;
            case "dulce":
                this.hambre -= 30;
                this.energia += 10;
                break;
            case "veneno":
                this.vivo = false;
                this.estadoA = "muerto";
                console.log(`${this.nombre} comio veneno`);
                return;
            default:
                console.log("Comida desconocida");
                return;
        }
        this.limitarValores();
        this.actualizarEstado();
    }
    dormir() {
        if (!this.vivo)
            return;
        this.energia += 30;
        this.hambre += 10;
        this.limitarValores();
        this.actualizarEstado();
    }
    jugar() {
        if (!this.vivo)
            return;
        this.energia -= 20;
        this.hambre += 15;
        this.limitarValores();
        this.actualizarEstado();
    }
    mostrarEstado() {
        console.log("----- ESTADO -----");
        console.log("Nombre:", this.nombre);
        console.log("Hambre:", this.hambre);
        console.log("Energía:", this.energia);
        console.log("Ánimo:", this.estadoA);
        console.log("Vivo:", this.vivo);
    }
    actualizarEstado() {
        if (!this.vivo) {
            this.estadoA = "muerto";
            return;
        }
        if (this.energia <= 0 || this.hambre >= 100) {
            this.vivo = false;
            this.estadoA = "muerto";
            return;
        }
        if (this.energia < 25)
            this.estadoA = "cansado";
        else if (this.hambre > 75)
            this.estadoA = "triste";
        else if (this.energia > 70 && this.hambre < 30)
            this.estadoA = "feliz";
        else
            this.estadoA = "normal";
    }
    limitarValores() {
        this.hambre = Math.max(0, Math.min(100, this.hambre));
        this.energia = Math.max(0, Math.min(100, this.energia));
    }
}
exports.Mascota = Mascota;
