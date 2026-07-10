import { BACKGROUNDS, SPRITES } from "@/content/story-data";
import { AUDIO_BUNDLE_NAME } from "@/constants";
import type { FileRouteTypes } from "@/routeTree.gen";
import type { AssetsManifest } from "@drincs/pixi-vn";

export const manifest: AssetsManifest = {
    bundles: [
        {
            name: AUDIO_BUNDLE_NAME,
            assets: [],
        },
        {
            name: "/" as FileRouteTypes["fullPaths"],
            assets: [
                { alias: "background_main_menu", src: BACKGROUNDS.menu },
                { alias: "lyra_icon", src: "/generated/icons/lyra_icon.png" },
                { alias: "mirei_icon", src: "/generated/icons/mirei_icon.png" },
                { alias: "noa_icon", src: "/generated/icons/noa_icon.png" },
                { alias: "eira_icon", src: "/generated/icons/eira_icon.png" },
            ],
        },
        {
            name: "start",
            assets: [
                { alias: "bg_atrium", src: BACKGROUNDS.atrium },
                { alias: "lyra_neutral", src: SPRITES.lyra.neutral },
                { alias: "lyra_smile", src: SPRITES.lyra.smile },
                { alias: "lyra_shock", src: SPRITES.lyra.shock },
                { alias: "lyra_angry", src: SPRITES.lyra.angry },
                { alias: "noa_grin", src: SPRITES.noa.grin },
                { alias: "noa_suspicious", src: SPRITES.noa.suspicious },
                { alias: "noa_shock", src: SPRITES.noa.shock },
                { alias: "mirei_neutral", src: SPRITES.mirei.neutral },
                { alias: "mirei_accuse", src: SPRITES.mirei.accuse },
                { alias: "eira_neutral", src: SPRITES.eira.neutral },
                { alias: "eira_furious", src: SPRITES.eira.furious },
                { alias: "eira_sorrow", src: SPRITES.eira.sorrow },
            ],
        },
        {
            name: "route_lyra",
            assets: [
                { alias: "lyra_side", src: SPRITES.lyra.side },
                { alias: "lyra_smile_route", src: SPRITES.lyra.smile },
                { alias: "lyra_shock_route", src: SPRITES.lyra.shock },
            ],
        },
        {
            name: "route_mirei",
            assets: [
                { alias: "bg_archive", src: BACKGROUNDS.archive },
                { alias: "mirei_front", src: SPRITES.mirei.front },
                { alias: "mirei_smile", src: SPRITES.mirei.smile },
                { alias: "mirei_sad", src: SPRITES.mirei.sad },
            ],
        },
        {
            name: "route_noa",
            assets: [
                { alias: "bg_lounge", src: BACKGROUNDS.lounge },
                { alias: "noa_side", src: SPRITES.noa.side },
                { alias: "noa_laugh", src: SPRITES.noa.laugh },
            ],
        },
        {
            name: "route_eira",
            assets: [
                { alias: "bg_clinic", src: BACKGROUNDS.clinic },
                { alias: "eira_front", src: SPRITES.eira.front },
                { alias: "eira_smile", src: SPRITES.eira.smile },
            ],
        },
        {
            name: "convergence",
            assets: [
                { alias: "bg_archive_convergence", src: BACKGROUNDS.archive },
            ],
        },
        {
            name: "truth_shared",
            assets: [],
        },
        {
            name: "truth_withheld",
            assets: [],
        },
        {
            name: "finale",
            assets: [
                { alias: "bg_cathedral", src: BACKGROUNDS.cathedral },
            ],
        },
        {
            name: "ending_expose",
            assets: [],
        },
        {
            name: "ending_flee",
            assets: [],
        },
        {
            name: "ending_reset",
            assets: [],
        },
    ],
};
