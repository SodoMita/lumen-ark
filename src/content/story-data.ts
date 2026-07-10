export const BACKGROUNDS = {
    menu: "/generated/backgrounds/main_menu_city.png",
    atrium: "/generated/backgrounds/glass_atrium.png",
    archive: "/generated/backgrounds/archive_sanctum.svg",
    lounge: "/generated/backgrounds/prism_lounge.svg",
    clinic: "/generated/backgrounds/clinic_roof.svg",
    cathedral: "/generated/backgrounds/null_cathedral.svg",
} as const;

export const SPRITES = {
    lyra: {
        neutral: "/generated/sprites/lyra_neutral.png",
        smile: "/generated/sprites/lyra_smile.png",
        shock: "/generated/sprites/lyra_shock.png",
        angry: "/generated/sprites/lyra_angry.png",
        front: "/generated/sprites/lyra_front.png",
        side: "/generated/sprites/lyra_side.png",
        back: "/generated/sprites/lyra_back.png",
    },
    mirei: {
        neutral: "/generated/sprites/mirei_neutral.png",
        smile: "/generated/sprites/mirei_smile.png",
        sad: "/generated/sprites/mirei_sad.png",
        accuse: "/generated/sprites/mirei_accuse.png",
        front: "/generated/sprites/mirei_front.png",
        side: "/generated/sprites/mirei_side.png",
        back: "/generated/sprites/mirei_back.png",
    },
    noa: {
        grin: "/generated/sprites/noa_grin.png",
        laugh: "/generated/sprites/noa_laugh.png",
        suspicious: "/generated/sprites/noa_suspicious.png",
        shock: "/generated/sprites/noa_shock.png",
        front: "/generated/sprites/noa_front.png",
        side: "/generated/sprites/noa_side.png",
        back: "/generated/sprites/noa_back.png",
    },
    eira: {
        neutral: "/generated/sprites/eira_neutral.png",
        smile: "/generated/sprites/eira_smile.png",
        furious: "/generated/sprites/eira_furious.png",
        sorrow: "/generated/sprites/eira_sorrow.png",
        front: "/generated/sprites/eira_front.png",
        side: "/generated/sprites/eira_side.png",
        back: "/generated/sprites/eira_back.png",
    },
} as const;

export const POSITIONS = {
    farLeft: 0.1,
    left: 0.23,
    center: 0.5,
    right: 0.77,
    farRight: 0.9,
} as const;

export const UI_THEMES = {
    menu: "menu",
    atrium: "atrium",
    archive: "archive",
    lounge: "lounge",
    clinic: "clinic",
    cathedral: "cathedral",
} as const;
