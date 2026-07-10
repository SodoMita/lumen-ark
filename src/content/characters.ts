import Character from "@/models/Character";
import { RegisteredCharacters } from "@drincs/pixi-vn";

export const mc = new Character("mc", {
    name: "Aster",
    surname: "Vale",
    color: "#d6f5ff",
});

export const lyra = new Character("lyra", {
    name: "Lyra",
    surname: "Veyn",
    color: "#7fefff",
    icon: "/generated/icons/lyra_icon.png",
});

export const mirei = new Character("mirei", {
    name: "Mirei",
    surname: "Solenne",
    color: "#f5d88f",
    icon: "/generated/icons/mirei_icon.png",
});

export const noa = new Character("noa", {
    name: "Noa",
    surname: "Prism",
    color: "#ff8fe8",
    icon: "/generated/icons/noa_icon.png",
});

export const eira = new Character("eira", {
    name: "Eira",
    surname: "Kest",
    color: "#ff9da8",
    icon: "/generated/icons/eira_icon.png",
});

export const caelum = new Character("caelum", {
    name: "Caelum",
    surname: "Voss",
    color: "#c4d1ff",
});

export const chorus = new Character("chorus", {
    name: "The Chorus",
    color: "#c9fbff",
});

RegisteredCharacters.add([mc, lyra, mirei, noa, eira, caelum, chorus]);
