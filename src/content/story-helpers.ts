import { SPRITE_SOURCE_SIZE } from "@/content/sprite-sizes";
import type Character from "@/models/Character";
import {
    canvas,
    moveIn,
    moveOut,
    narration,
    newChoiceOption,
    showWithFade,
    storage,
    type LabelRunModeType,
    type StepLabelProps,
    type StepLabelType,
    type StorageObjectType,
} from "@drincs/pixi-vn";

type StoryLabelId =
    | "start"
    | "route_lyra"
    | "route_mirei"
    | "route_noa"
    | "route_eira"
    | "convergence"
    | "truth_shared"
    | "truth_withheld"
    | "finale"
    | "ending_expose"
    | "ending_flee"
    | "ending_reset";

type CastAction = {
    alias: string;
    asset?: string;
    x?: number;
    y?: number;
    height?: number;
    mode?: "enter" | "show" | "exit";
    direction?: "left" | "right" | "up" | "down";
};

type BeatOptions = {
    scene?: {
        id: string;
        bg: string;
        chapter?: string;
        theme?: string;
    };
    cast?: CastAction[];
    say?: {
        character?: Character | string;
        text: string;
        glue?: boolean;
    };
    do?: (props: StepLabelProps) => Promise<void> | void;
};

const DEFAULT_HEIGHT = 960;
const CANVAS_WIDTH = 1920;
const CANVAS_HEIGHT = 1080;

export function beat(options: BeatOptions): StepLabelType<any> {
    return async (props) => {
        if (options.scene) {
            storage.set("scene", options.scene.id);
            storage.set("theme", options.scene.theme ?? options.scene.id);
            if (options.scene.chapter) {
                storage.set("chapter", options.scene.chapter);
            }
            await showWithFade(
                "bg",
                {
                    value: options.scene.bg,
                    options: {
                        width: CANVAS_WIDTH,
                        height: CANVAS_HEIGHT,
                        x: 0,
                        y: 0,
                    },
                },
                { duration: 0.45 },
            );
        }

        if (options.cast) {
            for (const action of options.cast) {
                const direction = action.direction ?? ((action.x ?? 0.5) < 0.5 ? "left" : "right");
                if (action.mode === "exit") {
                    moveOut(action.alias, {
                        direction,
                        duration: 0.35,
                        ease: "easeInOut",
                    });
                    continue;
                }
                const asset = action.asset || action.alias;
                const height = action.height ?? DEFAULT_HEIGHT;
                const source = SPRITE_SOURCE_SIZE[asset as keyof typeof SPRITE_SOURCE_SIZE];
                const scale = source ? height / source.height : 1;
                if (canvas.find(action.alias)) {
                    canvas.remove(action.alias, { ignoreTickers: true });
                }
                const component = {
                    value: asset,
                    options: {
                        xAlign: action.x ?? 0.5,
                        yAlign: action.y ?? 1,
                        scale,
                    },
                };
                if (action.mode === "enter") {
                    await moveIn(action.alias, component, {
                        direction,
                        duration: 0.38,
                        ease: "easeInOut",
                    });
                } else {
                    await showWithFade(action.alias, component, { duration: 0.28 });
                }
            }
        }

        if (options.do) {
            await options.do(props);
        }

        if (options.say) {
            narration.dialogGlue = !!options.say.glue;
            narration.dialogue = options.say.character
                ? { character: options.say.character, text: options.say.text }
                : options.say.text;
        }
    };
}

export function choiceStep(
    text: string,
    options: Array<{
        text: string;
        label: StoryLabelId;
        props?: StorageObjectType;
        type?: LabelRunModeType;
    }>,
): StepLabelType<any> {
    return () => {
        narration.dialogue = text;
        narration.choices = options.map((option) =>
            newChoiceOption(option.text, option.label, option.props || {}, {
                type: option.type || "jump",
            }),
        );
    };
}

export function setFlag(key: string, value: boolean = true) {
    storage.set(key, value);
}

export function getFlag(key: string) {
    return !!storage.get<boolean>(key);
}

export function inc(key: string, value: number = 1) {
    storage.set(key, (storage.get<number>(key) || 0) + value);
}

export function getNum(key: string) {
    return storage.get<number>(key) || 0;
}

export function setValue(key: string, value: string | number | boolean | undefined) {
    storage.set(key, value);
}

export function getValue<T = string>(key: string) {
    return storage.get<T>(key);
}

export function registerClue(key: string) {
    if (getFlag(key)) return;
    setFlag(key, true);
    inc("evidence", 1);
}

export function topRomance() {
    const entries = [
        { key: "aff_lyra", id: "lyra" },
        { key: "aff_mirei", id: "mirei" },
        { key: "aff_noa", id: "noa" },
        { key: "aff_eira", id: "eira" },
    ];
    entries.sort((a, b) => getNum(b.key) - getNum(a.key));
    return entries[0]?.id || "lyra";
}

export function clearStoryState() {
    for (const key of [
        "scene",
        "theme",
        "chapter",
        "route",
        "evidence",
        "aff_lyra",
        "aff_mirei",
        "aff_noa",
        "aff_eira",
        "clue_official",
        "clue_archive",
        "clue_lounge",
        "clue_clinic",
        "player_doubt",
        "player_truth",
        "ending_choice",
    ]) {
        storage.remove(key);
    }
}
