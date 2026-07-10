import { BACKGROUNDS, POSITIONS, SPRITES } from "@/content/story-data";
import {
    beat,
    choiceStep,
    clearStoryState,
    getNum,
    getValue,
    inc,
    registerClue,
    setFlag,
    setValue,
    topRomance,
} from "@/content/story-helpers";
import { caelum, chorus, eira, lyra, mc, mirei, noa } from "@/content/characters";
import { narration, newChoiceOption, newLabel } from "@drincs/pixi-vn";

const chosenHeart = () => topRomance() as "lyra" | "mirei" | "noa" | "eira";

const heartData = {
    lyra: {
        character: lyra,
        calm: SPRITES.lyra.smile,
        hurt: SPRITES.lyra.shock,
        fierce: SPRITES.lyra.angry,
    },
    mirei: {
        character: mirei,
        calm: SPRITES.mirei.smile,
        hurt: SPRITES.mirei.sad,
        fierce: SPRITES.mirei.accuse,
    },
    noa: {
        character: noa,
        calm: SPRITES.noa.grin,
        hurt: SPRITES.noa.shock,
        fierce: SPRITES.noa.suspicious,
    },
    eira: {
        character: eira,
        calm: SPRITES.eira.smile,
        hurt: SPRITES.eira.sorrow,
        fierce: SPRITES.eira.furious,
    },
} as const;

export const startLabel = newLabel("start", [
    async () => {
        clearStoryState();
        mc.name = "Aster";
        setValue("scene", "atrium");
        setValue("theme", "atrium");
        setValue("chapter", "Prologue · The Ring That Should Not Open");
    },
    beat({
        scene: {
            id: "atrium",
            bg: BACKGROUNDS.atrium,
            chapter: "Prologue · The Ring That Should Not Open",
            theme: "atrium",
        },
        cast: [
            {
                alias: "lyra",
                asset: SPRITES.lyra.neutral,
                x: POSITIONS.left,
                mode: "enter",
                direction: "left",
            },
        ],
        say: {
            character: lyra,
            text: "Hold still. The halo gate only opens like that for registered heirs, saints, or security disasters.",
        },
    }),
    beat({
        say: {
            character: mc,
            text: "I was only trying to cross the atrium.",
        },
    }),
    beat({
        say: {
            character: lyra,
            text: "And yet the gate bent toward you. Lumen Ark rarely improvises. That is why I dislike it when it does.",
        },
    }),
    () => {
        narration.requestInput({ type: "string" }, mc.name);
        narration.dialogue = "She studies the invitation in my hand before finally asking the one question I should have expected. \n\nWhat name do you give her?";
    },
    () => {
        mc.name = (narration.inputValue as string) || "Aster";
        narration.dialogue = { character: mc, text: `${mc.name} Vale.` };
    },
    beat({
        say: {
            character: lyra,
            text: `${mc.name} Vale. Then the dead architect really *did* invite you. Wonderful. I hate being surprised by the dead.`,
        },
    }),
    beat({
        cast: [
            {
                alias: "noa",
                asset: SPRITES.noa.grin,
                x: POSITIONS.right,
                mode: "enter",
                direction: "right",
            },
        ],
        say: {
            character: noa,
            text: "You say that like it's a flaw. I think it makes your city feel romantic.",
        },
    }),
    beat({
        say: {
            character: lyra,
            text: "Noa Prism. Were you following my investigation again?",
        },
    }),
    beat({
        say: {
            character: noa,
            text: "Investigation? Please. I was following the rumor that a dead man sent a private key to a very pretty stranger.",
        },
    }),
    beat({
        say: {
            character: mc,
            text: "I wouldn't call being surrounded by armed glass doors romantic.",
        },
    }),
    beat({
        cast: [
            {
                alias: "mirei",
                asset: SPRITES.mirei.neutral,
                x: POSITIONS.center,
                mode: "enter",
                direction: "right",
            },
            {
                alias: "lyra",
                asset: SPRITES.lyra.neutral,
                x: POSITIONS.farLeft,
                mode: "show",
            },
            {
                alias: "noa",
                asset: SPRITES.noa.grin,
                x: POSITIONS.farRight,
                mode: "show",
            },
        ],
        say: {
            character: mirei,
            text: "Romance and threat often arrive wearing the same white veil.",
        },
    }),
    beat({
        say: {
            character: noa,
            text: "Oh, good. The archive oracle is here. Now all we need is blood on the marble and a terrible omen.",
        },
    }),
    beat({
        say: {
            character: mirei,
            text: "You always joke one heartbeat before the omen arrives.",
        },
    }),
    beat({
        say: {
            character: chorus,
            text: "Emergency null-bloom detected in the eastern transept. Civil calm protocols initiating.",
        },
    }),
    beat({
        cast: [
            {
                alias: "eira",
                asset: SPRITES.eira.neutral,
                x: POSITIONS.center,
                mode: "show",
            },
            {
                alias: "mirei",
                mode: "exit",
                direction: "left",
            },
        ],
        say: {
            character: eira,
            text: "Move. If the floor starts singing, somebody's already dying.",
        },
    }),
    beat({
        say: {
            text: "A ring of pale light blooms across the atrium floor. A woman in a councilor's white mantle collapses inside it, unmoving. The marble around her begins to fill with geometric petals that look too exact to be flowers and too elegant to be code.",
        },
    }),
    beat({
        cast: [
            {
                alias: "lyra",
                asset: SPRITES.lyra.shock,
                x: POSITIONS.left,
                mode: "show",
            },
            {
                alias: "noa",
                asset: SPRITES.noa.shock,
                x: POSITIONS.right,
                mode: "show",
            },
            {
                alias: "eira",
                asset: SPRITES.eira.neutral,
                x: POSITIONS.center,
                mode: "show",
            },
        ],
        say: {
            character: lyra,
            text: "Councilor Sen. She was inside a sealed wing ten minutes ago.",
        },
    }),
    beat({
        say: {
            character: eira,
            text: "Not dead. Hollowed. Whoever did this stripped memory before blood. That's deliberate.",
        },
    }),
    beat({
        cast: [
            {
                alias: "mirei",
                asset: SPRITES.mirei.accuse,
                x: POSITIONS.farLeft,
                mode: "enter",
                direction: "left",
                height: 920,
            },
            {
                alias: "lyra",
                asset: SPRITES.lyra.angry,
                x: 0.32,
                mode: "show",
            },
            {
                alias: "eira",
                asset: SPRITES.eira.neutral,
                x: 0.6,
                mode: "show",
            },
            {
                alias: "noa",
                asset: SPRITES.noa.suspicious,
                x: POSITIONS.farRight,
                mode: "show",
                height: 920,
            },
        ],
        say: {
            character: mirei,
            text: "These petals are Canticle Zero. An old forbidden liturgy. Someone wanted this found by the right eyes.",
        },
    }),
    beat({
        say: {
            character: noa,
            text: "Or the wrong ones. Depends whether your church writes history before or after the crime.",
        },
    }),
    beat({
        say: {
            character: lyra,
            text: "Enough. One councilor collapses, one dead architect sends invitations, and the gate bends toward a stranger. I am done pretending these are unrelated.",
        },
    }),
    beat({
        say: {
            text: "Four women, four accusations, four impossible kinds of certainty. In the shining heart of this city, nobody agrees on what counts as mercy, law, or sin. Only one thing is clear: whatever found me in Lumen Ark started long before I arrived.",
        },
    }),
    beat({
        say: {
            character: eira,
            text: `${mc.name}, pick quickly. The Chorus will lock this district in ninety seconds, and every route out of here belongs to someone dangerous.`,
        },
    }),
    choiceStep("Who do I follow first?", [
        {
            text: "Go with Lyra and see the official record before it gets cleaned.",
            label: "route_lyra",
        },
        {
            text: "Go with Mirei into the archive and ask why a dead man knew my name.",
            label: "route_mirei",
        },
        {
            text: "Go with Noa and pull the leak before the city buries it.",
            label: "route_noa",
        },
        {
            text: "Go with Eira and keep the witness alive long enough to talk.",
            label: "route_eira",
        },
    ]),
]);

export const lyraRoute = newLabel("route_lyra", [
    () => {
        setValue("route", "lyra");
        inc("aff_lyra", 2);
    },
    beat({
        scene: {
            id: "atrium",
            bg: BACKGROUNDS.atrium,
            chapter: "Act I · The Official Version",
            theme: "atrium",
        },
        cast: [
            { alias: "mirei", mode: "exit", direction: "left" },
            { alias: "noa", mode: "exit", direction: "right" },
            { alias: "eira", mode: "exit", direction: "right" },
            { alias: "lyra", asset: SPRITES.lyra.side, x: 0.18, mode: "show", height: 980 },
        ],
        say: {
            text: "Lyra takes me through an auxiliary corridor of mirrored glass and sealed casework. The academy feels immaculate in the way a blade feels immaculate: beautiful because it leaves so little room for softness.",
        },
    }),
    beat({
        cast: [{ alias: "lyra", asset: SPRITES.lyra.neutral, x: POSITIONS.left, mode: "show" }],
        say: {
            character: lyra,
            text: "Everyone thinks I worship the rules. Truth is simpler: rules leave footprints. People rarely do.",
        },
    }),
    beat({
        say: {
            character: mc,
            text: "And what do my footprints say?",
        },
    }),
    beat({
        cast: [{ alias: "lyra", asset: SPRITES.lyra.smile, x: POSITIONS.left, mode: "show" }],
        say: {
            character: lyra,
            text: "That you're frightened and pretending to be composed. I respect the effort.",
        },
    }),
    beat({
        say: {
            text: "She opens a private ledger. Councilor Sen's movement log unfurls in pale blue columns. The final authorized entry into the sealed wing was signed by Chancellor Caelum Voss... seven hours *after* he publicly declared himself offsite.",
        },
        do: () => registerClue("clue_official"),
    }),
    beat({
        cast: [{ alias: "lyra", asset: SPRITES.lyra.angry, x: POSITIONS.left, mode: "show" }],
        say: {
            character: lyra,
            text: "Either the chancellor lied, or someone forged a key that should only exist inside the Synod. Neither possibility is survivable for the city if announced the wrong way.",
        },
    }),
    beat({
        say: {
            character: mc,
            text: "Then why show me?",
        },
    }),
    beat({
        cast: [{ alias: "lyra", asset: SPRITES.lyra.shock, x: POSITIONS.left, mode: "show" }],
        say: {
            character: lyra,
            text: "Because the architect who sent for you saved my younger brother once. Because he told me that when the city finally chose between truth and comfort, I would need someone who hadn't already sold their conscience to either.",
        },
    }),
    beat({
        say: {
            text: "Her gloves hide her hands, but not the small tremor in her shoulders. For the first time she looks less like the city's blade and more like the woman forced to hold it.",
        },
    }),
    beat({
        cast: [{ alias: "lyra", asset: SPRITES.lyra.smile, x: POSITIONS.left, mode: "show" }],
        say: {
            character: lyra,
            text: `${mc.name}... if I start sounding merciful, don't mistake it for weakness. I can care about people and still choose violence when I must.`,
        },
    }),
    beat({
        say: {
            character: mc,
            text: "Maybe that's what makes you dangerous in the right direction.",
        },
    }),
    beat({
        cast: [{ alias: "lyra", asset: SPRITES.lyra.shock, x: POSITIONS.left, mode: "show" }],
        say: {
            character: lyra,
            text: "...You should not say things like that while looking at me that directly.",
        },
    }),
    async (props) => narration.jump("convergence", props),
]);

export const mireiRoute = newLabel("route_mirei", [
    () => {
        setValue("route", "mirei");
        inc("aff_mirei", 2);
    },
    beat({
        scene: {
            id: "archive",
            bg: BACKGROUNDS.archive,
            chapter: "Act I · The Archive That Breathes",
            theme: "archive",
        },
        cast: [
            { alias: "lyra", mode: "exit", direction: "left" },
            { alias: "noa", mode: "exit", direction: "right" },
            { alias: "eira", mode: "exit", direction: "right" },
            { alias: "mirei", asset: SPRITES.mirei.front, x: POSITIONS.center, mode: "enter" },
        ],
        say: {
            text: "Mirei leads me down through the archive sanctum where crystal tablets hover like sleeping saints. Every step echoes with a reverence that feels almost invasive, as if silence itself is listening.",
        },
    }),
    beat({
        cast: [{ alias: "mirei", asset: SPRITES.mirei.smile, x: POSITIONS.center, mode: "show" }],
        say: {
            character: mirei,
            text: "Most people come here wanting answers. The archive prefers confessions.",
        },
    }),
    beat({
        say: {
            character: mc,
            text: "Then what did you bring me here for?",
        },
    }),
    beat({
        cast: [{ alias: "mirei", asset: SPRITES.mirei.neutral, x: POSITIONS.center, mode: "show" }],
        say: {
            character: mirei,
            text: "To see whether the dead architect trusted you more than he trusted me. I have been jealous of ghosts before. It is unbecoming, but honest.",
        },
    }),
    beat({
        say: {
            text: "A hidden tablet opens only after my invitation touches it. The message inside is unsigned, but the voice is intimate enough to feel like a hand against the back of my neck: *When the false peace begins its second harvest, find the counter-key named Vale.*",
        },
        do: () => registerClue("clue_archive"),
    }),
    beat({
        cast: [{ alias: "mirei", asset: SPRITES.mirei.sad, x: POSITIONS.center, mode: "show" }],
        say: {
            character: mirei,
            text: `Counter-key. So it is true. You are not an accident, ${mc.name}. You are a contingency.`,
        },
    }),
    beat({
        say: {
            character: mc,
            text: "You say that like it's worse than being a person.",
        },
    }),
    beat({
        cast: [{ alias: "mirei", asset: SPRITES.mirei.accuse, x: POSITIONS.center, mode: "show" }],
        say: {
            character: mirei,
            text: "In Lumen Ark, systems are treated more kindly than people. I should know. I was raised by one.",
        },
    }),
    beat({
        say: {
            text: "She admits it without flinching: she belongs to the Vesper Choir, the heretical network blamed for every elegant disaster the Synod fails to understand. Yet her eyes do not look feverish or cruel. They look tired.",
        },
    }),
    beat({
        cast: [{ alias: "mirei", asset: SPRITES.mirei.smile, x: POSITIONS.center, mode: "show" }],
        say: {
            character: mirei,
            text: "Call me traitor if you wish. I will still tell you the truth: the city is powered by what its people cannot bear to remember.",
        },
    }),
    beat({
        say: {
            character: mc,
            text: "And you? What can *you* not bear?",
        },
    }),
    beat({
        cast: [{ alias: "mirei", asset: SPRITES.mirei.sad, x: POSITIONS.center, mode: "show" }],
        say: {
            character: mirei,
            text: "That I learned tenderness from forbidden things. That when I look at you, I do not only see prophecy. I see the possibility of someone I might choose before the world chooses for me.",
        },
    }),
    async (props) => narration.jump("convergence", props),
]);

export const noaRoute = newLabel("route_noa", [
    () => {
        setValue("route", "noa");
        inc("aff_noa", 2);
    },
    beat({
        scene: {
            id: "lounge",
            bg: BACKGROUNDS.lounge,
            chapter: "Act I · A Smile With Teeth",
            theme: "lounge",
        },
        cast: [
            { alias: "lyra", mode: "exit", direction: "left" },
            { alias: "mirei", mode: "exit", direction: "left" },
            { alias: "eira", mode: "exit", direction: "right" },
            { alias: "noa", asset: SPRITES.noa.side, x: POSITIONS.left, mode: "enter", direction: "right" },
        ],
        say: {
            text: "Noa drags me into the prism lounge through a service corridor lined with mirrored booths and privacy veils. The room looks like it was designed by someone who thought seduction and surveillance could share a chandelier.",
        },
    }),
    beat({
        cast: [{ alias: "noa", asset: SPRITES.noa.grin, x: POSITIONS.left, mode: "show" }],
        say: {
            character: noa,
            text: "Relax. If I wanted to sell you, I'd at least make you a better outfit first.",
        },
    }),
    beat({
        say: {
            character: mc,
            text: "That is somehow not comforting.",
        },
    }),
    beat({
        cast: [{ alias: "noa", asset: SPRITES.noa.laugh, x: POSITIONS.left, mode: "show" }],
        say: {
            character: noa,
            text: "Good. That means you're listening.",
        },
    }),
    beat({
        say: {
            text: "She cracks a private mirror node and floods the table with stolen footage. Councilor Sen enters the sealed wing alive, alone, and very much aware of where she is going. At the door, she mouths one phrase to someone off-camera: *Tell the heir I chose this.*",
        },
        do: () => registerClue("clue_lounge"),
    }),
    beat({
        cast: [{ alias: "noa", asset: SPRITES.noa.suspicious, x: POSITIONS.left, mode: "show" }],
        say: {
            character: noa,
            text: "That's not a kidnapping. That's a meeting. Or a surrender. Either way, the public story is already a lie.",
        },
    }),
    beat({
        say: {
            character: mc,
            text: "Why help me? You barely know me.",
        },
    }),
    beat({
        cast: [{ alias: "noa", asset: SPRITES.noa.grin, x: POSITIONS.left, mode: "show" }],
        say: {
            character: noa,
            text: "Because I barely know you. Everyone else in this city is already claimed by someone's script.",
        },
    }),
    beat({
        cast: [{ alias: "noa", asset: SPRITES.noa.shock, x: POSITIONS.left, mode: "show" }],
        say: {
            character: noa,
            text: "And because once, when I was younger and meaner, I sold a faceprint to the wrong patron. A man vanished from every registry by sunrise. I still don't know whether he died or merely stopped being allowed to exist.",
        },
    }),
    beat({
        say: {
            text: "Her flippancy cracks for only a second, but the second is enough. Under the laugh is a conscience sharp enough to wound her every time she uses it.",
        },
    }),
    beat({
        cast: [{ alias: "noa", asset: SPRITES.noa.grin, x: POSITIONS.left, mode: "show" }],
        say: {
            character: noa,
            text: `${mc.name}, if you turn out to be terrible, at least try to be terribly honest. I can work with that. Also, purely for journalistic reasons, your serious face is kind of lethal.`,
        },
    }),
    beat({
        say: {
            character: mc,
            text: "That sounded less journalistic than advertised.",
        },
    }),
    beat({
        cast: [{ alias: "noa", asset: SPRITES.noa.laugh, x: POSITIONS.left, mode: "show" }],
        say: {
            character: noa,
            text: "Then sue me after we topple a regime.",
        },
    }),
    async (props) => narration.jump("convergence", props),
]);

export const eiraRoute = newLabel("route_eira", [
    () => {
        setValue("route", "eira");
        inc("aff_eira", 2);
    },
    beat({
        scene: {
            id: "clinic",
            bg: BACKGROUNDS.clinic,
            chapter: "Act I · Rain Over White Glass",
            theme: "clinic",
        },
        cast: [
            { alias: "lyra", mode: "exit", direction: "left" },
            { alias: "mirei", mode: "exit", direction: "left" },
            { alias: "noa", mode: "exit", direction: "right" },
            { alias: "eira", asset: SPRITES.eira.front, x: POSITIONS.center, mode: "enter" },
        ],
        say: {
            text: "The rooftop clinic smells of antiseptic rain and burnt circuitry. Eira pushes me inside with one hand while the other keeps pressure on the witness's throat where light is trying to leak out instead of blood.",
        },
    }),
    beat({
        cast: [{ alias: "eira", asset: SPRITES.eira.furious, x: POSITIONS.center, mode: "show" }],
        say: {
            character: eira,
            text: "If anyone asks, you were never here. If Lyra asks, especially never here.",
        },
    }),
    beat({
        say: {
            character: mc,
            text: "You don't trust her?",
        },
    }),
    beat({
        cast: [{ alias: "eira", asset: SPRITES.eira.neutral, x: POSITIONS.center, mode: "show" }],
        say: {
            character: eira,
            text: "I trust her to mean well. That's not always safer.",
        },
    }),
    beat({
        say: {
            text: "She attaches a contraband halo injector to the witness's neck. The woman convulses once and whispers through split breaths: *The Saint Engine drinks sorrow. The second harvest begins beneath the null cathedral.*",
        },
        do: () => registerClue("clue_clinic"),
    }),
    beat({
        cast: [{ alias: "eira", asset: SPRITES.eira.sorrow, x: POSITIONS.center, mode: "show" }],
        say: {
            character: eira,
            text: "Damn it. I was afraid of that wording.",
        },
    }),
    beat({
        say: {
            character: mc,
            text: "You know what the Saint Engine is?",
        },
    }),
    beat({
        cast: [{ alias: "eira", asset: SPRITES.eira.neutral, x: POSITIONS.center, mode: "show" }],
        say: {
            character: eira,
            text: "I know what it leaves behind. People with perfect vitals and missing grief. Kids whose records say they lost nobody, yet wake up screaming for mothers they can't remember.",
        },
    }),
    beat({
        say: {
            text: "She stores stolen medicine, forged identities, and censored names in hidden drawers under the clinic floor. To the Synod she is a criminal. To the erased she is the only reason they still have birthdays.",
        },
    }),
    beat({
        cast: [{ alias: "eira", asset: SPRITES.eira.smile, x: POSITIONS.center, mode: "show" }],
        say: {
            character: eira,
            text: `${mc.name}, I don't need you innocent. I just need you capable of deciding who gets hurt and being honest about the price.`,
        },
    }),
    beat({
        say: {
            character: mc,
            text: "And if I decide badly?",
        },
    }),
    beat({
        cast: [{ alias: "eira", asset: SPRITES.eira.sorrow, x: POSITIONS.center, mode: "show" }],
        say: {
            character: eira,
            text: "Then I'll stop you. Gently if I can. Violently if I have to. Still... I'd rather stand beside you than across from you.",
        },
    }),
    async (props) => narration.jump("convergence", props),
]);

export const convergenceLabel = newLabel("convergence", [
    beat({
        scene: {
            id: "archive",
            bg: BACKGROUNDS.archive,
            chapter: "Act II · Four Versions of the Same Sin",
            theme: "archive",
        },
        cast: [
            { alias: "lyra", asset: SPRITES.lyra.neutral, x: POSITIONS.farLeft, mode: "enter", direction: "left", height: 900 },
            { alias: "mirei", asset: SPRITES.mirei.neutral, x: 0.38, mode: "enter", direction: "left", height: 900 },
            { alias: "noa", asset: SPRITES.noa.suspicious, x: 0.62, mode: "enter", direction: "right", height: 900 },
            { alias: "eira", asset: SPRITES.eira.neutral, x: POSITIONS.farRight, mode: "enter", direction: "right", height: 900 },
        ],
        say: {
            text: "We reconvene in the archive sanctum. The room makes liars feel loud, which in this company is almost a public service.",
        },
    }),
    () => {
        const route = getValue<string>("route");
        if (route === "lyra") {
            narration.dialogue = { character: lyra, text: "Caelum's seal moved after his alibi. Someone at the top is already tampering with the narrative." };
            return;
        }
        if (route === "mirei") {
            narration.dialogue = { character: mirei, text: `The architect named ${mc.name} a counter-key. This was never merely an invitation. It was a failsafe.` };
            return;
        }
        if (route === "noa") {
            narration.dialogue = { character: noa, text: `Councilor Sen walked into that chamber willingly. She wanted ${mc.name} to know she chose it.` };
            return;
        }
        narration.dialogue = { character: eira, text: "The witness named the Saint Engine and the null cathedral. Memory extraction on that scale isn't a rumor anymore." };
    },
    beat({
        say: {
            character: noa,
            text: "So the official story is false, the holy story is cursed, and the medical story is somehow worse. Great. Love a city with range.",
        },
    }),
    beat({
        cast: [{ alias: "lyra", asset: SPRITES.lyra.angry, x: POSITIONS.farLeft, mode: "show", height: 900 }],
        say: {
            character: lyra,
            text: "This isn't a joke, Noa.",
        },
    }),
    beat({
        cast: [{ alias: "noa", asset: SPRITES.noa.grin, x: 0.62, mode: "show", height: 900 }],
        say: {
            character: noa,
            text: "No. It's a coping mechanism. Different toolset.",
        },
    }),
    beat({
        cast: [{ alias: "mirei", asset: SPRITES.mirei.accuse, x: 0.38, mode: "show", height: 900 }],
        say: {
            character: mirei,
            text: "Argue later. The pattern is obvious now: someone is preparing a second harvest, another citywide extraction dressed as salvation.",
        },
    }),
    beat({
        cast: [{ alias: "eira", asset: SPRITES.eira.furious, x: POSITIONS.farRight, mode: "show", height: 900 }],
        say: {
            character: eira,
            text: "And if that happens, the wards full of already-damaged people won't survive it.",
        },
    }),
    beat({
        say: {
            text: "Their eyes turn to me all at once. Not because I deserve it. Because the dead architect built this moment so I would have to.",
        },
    }),
    beat({
        say: {
            character: mc,
            text: "There's something else. I think he expected me here for more than witnessing.",
        },
    }),
    choiceStep("How honest am I with them?", [
        {
            text: "Tell all four women everything: the invitation, the way the gate answered, the sense that I was chosen as part of the machine.",
            label: "truth_shared",
        },
        {
            text: "Hold some of it back and only confide in the one who feels least likely to use me.",
            label: "truth_withheld",
        },
    ]),
]);

export const truthSharedLabel = newLabel("truth_shared", [
    () => {
        setFlag("player_truth", true);
    },
    beat({
        say: {
            character: mc,
            text: "The architect's invitation unlocked hidden records. The gate reacted to me. If this city has a lock, I'm probably one of the keys.",
        },
    }),
    beat({
        cast: [{ alias: "lyra", asset: SPRITES.lyra.shock, x: POSITIONS.farLeft, mode: "show", height: 900 }],
        say: {
            character: lyra,
            text: "That is either the bravest confession I've heard in months or the worst possible timing for trust. Maybe both.",
        },
    }),
    beat({
        cast: [{ alias: "mirei", asset: SPRITES.mirei.smile, x: 0.38, mode: "show", height: 900 }],
        say: {
            character: mirei,
            text: "Good. Secrets ferment into dogma if kept too long.",
        },
    }),
    beat({
        cast: [{ alias: "eira", asset: SPRITES.eira.smile, x: POSITIONS.farRight, mode: "show", height: 900 }],
        say: {
            character: eira,
            text: "Then we protect the key by telling the truth before someone else weaponizes it.",
        },
    }),
    async (props) => narration.jump("finale", props),
]);

export const truthWithheldLabel = newLabel("truth_withheld", [
    () => {
        setFlag("player_doubt", true);
        const chosen = chosenHeart();
        inc(`aff_${chosen}`, 1);
    },
    () => {
        const chosen = chosenHeart();
        const data = heartData[chosen];
        narration.dialogue = {
            character: data.character,
            text:
                chosen === "lyra"
                    ? "You don't have to say it in front of all of them. Tell me the part that matters, and I'll carry the rest with you until you're ready."
                    : chosen === "mirei"
                      ? "Then keep the dangerous part between us for one more hour. Intimacy is also a strategy."
                      : chosen === "noa"
                        ? "Okay. Your secret gets the premium lockbox treatment. I only exploit governments, not beautiful disasters."
                        : "Fine. Tell me later. Surviving the next hour matters more than perfect honesty."
        };
    },
    beat({
        say: {
            text: "The others let the silence stand, though none of them look satisfied. Trust narrows into something sharper, more private, and more dangerous.",
        },
    }),
    async (props) => narration.jump("finale", props),
]);

export const finaleLabel = newLabel("finale", [
    beat({
        scene: {
            id: "cathedral",
            bg: BACKGROUNDS.cathedral,
            chapter: "Act III · The City Eats Its Grief",
            theme: "cathedral",
        },
        cast: [
            { alias: "lyra", mode: "exit", direction: "left" },
            { alias: "mirei", mode: "exit", direction: "left" },
            { alias: "noa", mode: "exit", direction: "right" },
            { alias: "eira", mode: "exit", direction: "right" },
        ],
        say: {
            text: "The null cathedral waits beneath the city like an apology nobody meant. Broken rings hum above a black-white altar. The air is cold enough to make holiness feel mechanical.",
        },
    }),
    () => {
        const chosen = chosenHeart();
        const data = heartData[chosen];
        narration.dialogue = {
            character: data.character,
            text:
                chosen === "lyra"
                    ? `Stay behind me, ${mc.name}. If this becomes a battle, I want the first sin to be mine.`
                    : chosen === "mirei"
                      ? "Do not fear the room. Fear only the stories men build to justify rooms like this."
                      : chosen === "noa"
                        ? "If we live, I'm charging the city for emotional damages. If we die, haunt me attractively."
                        : "Breathe. If your knees shake, that's your body being smarter than your pride."
        };
    },
    beat({
        say: {
            character: caelum,
            text: "At last. The variable arrives with witnesses. I had hoped for efficiency, but theatre has its uses.",
        },
    }),
    beat({
        say: {
            text: "Chancellor Caelum's voice pours from the cathedral glass. There is no body, only reflected authority and a thousand pale sigils moving like restrained birds.",
        },
    }),
    beat({
        say: {
            character: caelum,
            text: "Lumen Ark is peaceful because grief is too loud to govern with. We refined the problem. We stored mourning, rage, trauma, and destabilizing memory in the Saint Engine. Your architect mentor wished to break that covenant. Councilor Sen volunteered to verify the succession.",
        },
    }),
    beat({
        cast: [{ alias: "mirei", asset: SPRITES.mirei.accuse, x: POSITIONS.left, mode: "enter", direction: "left" }],
        say: {
            character: mirei,
            text: "You call a harvest a covenant because prettier words offend less cleanly.",
        },
    }),
    beat({
        cast: [{ alias: "lyra", asset: SPRITES.lyra.angry, x: 0.34, mode: "enter", direction: "left" }],
        say: {
            character: lyra,
            text: "You erased citizens and called it order. Whatever authority you had ends here.",
        },
    }),
    beat({
        cast: [{ alias: "noa", asset: SPRITES.noa.suspicious, x: 0.66, mode: "enter", direction: "right" }],
        say: {
            character: noa,
            text: "Please tell me you archived a confession in a format with subtitles.",
        },
    }),
    beat({
        cast: [{ alias: "eira", asset: SPRITES.eira.furious, x: POSITIONS.right, mode: "enter", direction: "right" }],
        say: {
            character: eira,
            text: "How many children did your peace leave empty?",
        },
    }),
    beat({
        say: {
            character: caelum,
            text: "Enough to preserve millions more. Heroism and villainy are provincial categories. Stability is a scale. Someone must accept the ugliness of balancing it.",
        },
    }),
    beat({
        say: {
            text: "He offers me the city's quiet apocalypse with the tenderness of a priest offering communion. If I yield the counter-key, the second harvest will begin cleanly. If I refuse, the engine can be exposed, broken, or stolen — and every outcome risks blood.",
        },
    }),
    () => {
        const options = [] as Array<{
            text: string;
            label: "ending_expose" | "ending_flee" | "ending_reset";
        }>;
        if (getNum("evidence") >= 2 && getValue<boolean>("player_truth")) {
            options.push({
                text: "Use the gathered evidence to expose the Saint Engine to the entire city.",
                label: "ending_expose",
            });
        }
        options.push({
            text: "Seize the counter-key and run before any faction can own it.",
            label: "ending_flee",
        });
        options.push({
            text: "Trigger a controlled reset and stop the second harvest by force, even if the truth stays buried.",
            label: "ending_reset",
        });
        narration.dialogue = "Every one of them is waiting for my answer. I finally understand the real cruelty of power: sometimes every choice is a wound and all that changes is where it lands.";
        narration.choices = options.map((option) =>
            newChoiceOption(option.text, option.label, {}, { type: "jump" }),
        );
    },
]);

export const endingExposeLabel = newLabel("ending_expose", [
    () => setValue("ending_choice", "expose"),
    beat({
        say: {
            character: mc,
            text: "No more hidden mercy. No more curated peace. If this city wants quiet, it can earn it honestly.",
        },
    }),
    beat({
        say: {
            text: "Noa hijacks the cathedral mirrors, Lyra forces open the legal seals, Mirei floods the liturgical network, and Eira injects the witness archive into every public ward terminal. The truth hits Lumen Ark all at once: the Synod built paradise by eating its people's pain.",
        },
    }),
    beat({
        say: {
            text: "Riots ignite. So do vigils. Some call us liberators. Some call us monsters for returning grief to those who had survived only because it was stolen from them. Both are right often enough to hurt.",
        },
    }),
    () => {
        const chosen = chosenHeart();
        if (chosen === "lyra") {
            narration.dialogue = {
                character: lyra,
                text: "When the tribunals begin, stand beside me. Let them see law rebuilt by people who can still bleed for it. And after... stay. I would like to learn what peace feels like when it isn't engineered. With you.",
            };
            return;
        }
        if (chosen === "mirei") {
            narration.dialogue = {
                character: mirei,
                text: "The city will write us as lovers, heretics, or traitors depending on who survives the printing. Let them. I only care that, for one impossible night, you chose truth and I was allowed to witness your becoming.",
            };
            return;
        }
        if (chosen === "noa") {
            narration.dialogue = {
                character: noa,
                text: `Congratulations, ${mc.name}. We're officially history's hottest public enemy couple. When this settles, let me take you somewhere with worse architecture and fewer authoritarian bishops.`,
            };
            return;
        }
        narration.dialogue = {
            character: eira,
            text: "There will be funerals, therapy wards, and people waking into their own pain again. I should go where the hurt is. Come with me when you're ready. We can build something kinder in the rubble.",
        };
    },
    beat({
        say: {
            text: "The city does not forgive us. It does, however, wake up. Sometimes that is the more romantic miracle.",
        },
    }),
]);

export const endingFleeLabel = newLabel("ending_flee", [
    () => setValue("ending_choice", "flee"),
    beat({
        say: {
            character: mc,
            text: "None of you get to own this key. Not the Synod. Not the Choir. Not even me. We leave with it, and the city learns to fear uncertainty for once.",
        },
    }),
    beat({
        say: {
            text: "The cathedral erupts. Lyra cuts the seals, Noa blinds the surveillance, Mirei fractures the prayer lattice, and Eira doses the chamber with white static. In the confusion I wrench the counter-key free and the Saint Engine goes dark enough for us to disappear.",
        },
    }),
    beat({
        say: {
            text: "Lumen Ark survives, but no longer knows when the next collapse might come. Some call it cowardice that we ran. Others call it mercy that we denied every faction its absolute victory.",
        },
    }),
    () => {
        const chosen = chosenHeart();
        if (chosen === "lyra") {
            narration.dialogue = {
                character: lyra,
                text: `I spent my life believing duty was a place. It isn't. It's a person, sometimes. Keep walking, ${mc.name}. If exile is the price of choosing you over the machine, I can pay it.`,
            };
            return;
        }
        if (chosen === "mirei") {
            narration.dialogue = {
                character: mirei,
                text: "At last, a pilgrimage worth making. No cathedral, no doctrine, just distance and the scandal of wanting you more than certainty.",
            };
            return;
        }
        if (chosen === "noa") {
            narration.dialogue = {
                character: noa,
                text: "We are going to be mythologized *so badly*. I hope they at least get the flirting right.",
            };
            return;
        }
        narration.dialogue = {
            character: eira,
            text: "Running isn't surrender if you're carrying lives out with you. We'll find the erased first. Then maybe, if the world behaves, I'll let myself want something softer too.",
        };
    },
    beat({
        say: {
            text: "Behind us the city glows like a shrine. Ahead of us is uncertainty, a stolen future, and the first honest horizon I've seen since arriving.",
        },
    }),
]);

export const endingResetLabel = newLabel("ending_reset", [
    () => setValue("ending_choice", "reset"),
    beat({
        say: {
            character: mc,
            text: "If I can't save everyone cleanly, then I stop the harvest first and argue with history later.",
        },
    }),
    beat({
        say: {
            text: "I force the counter-key into the cathedral lock and choose a brutal compromise. The Saint Engine purges its stored command structure without broadcasting its archive. The second harvest dies in its cradle. The Synod loses the mechanism — but not every secret.",
        },
    }),
    beat({
        say: {
            text: "People live. Many never learn how near they came to losing themselves again. Justice becomes partial, delayed, debatable. It is not clean enough for saints. It may be humane enough for survivors.",
        },
    }),
    () => {
        const chosen = chosenHeart();
        if (chosen === "lyra") {
            narration.dialogue = {
                character: lyra,
                text: "I should condemn what you chose. Instead I only understand it too well. Stay with me while we carry the consequence. I don't want to be righteous alone.",
            };
            return;
        }
        if (chosen === "mirei") {
            narration.dialogue = {
                character: mirei,
                text: "An imperfect mercy is still mercy. I will mourn the truth we buried — and I will still take your hand, because love has always been another form of blasphemy against purity.",
            };
            return;
        }
        if (chosen === "noa") {
            narration.dialogue = {
                character: noa,
                text: "You know this means we get to spend years arguing over whether that was noble or reckless, right? Good. I'd hate to waste all this chemistry on uncomplicated happiness.",
            };
            return;
        }
        narration.dialogue = {
            character: eira,
            text: "I wanted the whole wound opened. You chose the operation instead. I can't promise I'll stop arguing with you about it. I can promise I won't leave.",
        };
    },
    beat({
        say: {
            text: "In Lumen Ark, heroes and villains remain a matter of angle. But when dawn rises through glass, I am no longer afraid of being seen from more than one side.",
        },
    }),
]);
