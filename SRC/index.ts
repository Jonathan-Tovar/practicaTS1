import { Mascota } from "./Mascota";

const mascota = new Mascota("Firulais");

mascota.jugar();
mascota.comer("manzana");
mascota.dormir();
mascota.mostrarEstado();

mascota.comer("veneno");
mascota.jugar(); // no hace nada
mascota.mostrarEstado();