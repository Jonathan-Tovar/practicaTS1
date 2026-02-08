"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const Mascota_1 = require("./Mascota");
const mascota = new Mascota_1.Mascota("Firulais");
mascota.jugar();
mascota.comer("manzana");
mascota.dormir();
mascota.mostrarEstado();
mascota.comer("veneno");
mascota.jugar(); // no hace nada
mascota.mostrarEstado();
