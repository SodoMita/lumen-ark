import { Button } from "@/components/ui/button";
import { useChoiceMenuHotkeys } from "@/lib/hooks/hotkeys-hooks";
import { useNarrationFunctions } from "@/lib/hooks/narration-hooks";
import { useQueryChoiceMenuOptions } from "@/lib/query/narration-query";
import { GameStatus } from "@/lib/stores/game-status-store";
import { TextDisplaySettings } from "@/lib/stores/text-display-settings-store";
import { useDebouncedValue } from "@tanstack/react-pacer";
import { useSelector } from "@tanstack/react-store";
import { CornerDownLeft } from "lucide-react";

export function ChoiceMenu() {
    const loading = useSelector(GameStatus.store, (state) => state.loading);
    const { data: menu = [] } = useQueryChoiceMenuOptions();
    const isTyping = useSelector(TextDisplaySettings.store, (state) => state.inProgress);
    const { selectChoice } = useNarrationFunctions();
    const [debouncedMenu] = useDebouncedValue(isTyping ? [] : menu, { wait: 50 });
    const { menuRef } = useChoiceMenuHotkeys(debouncedMenu.length);

    return (
        <div
            ref={menuRef}
            className="flex h-full w-full flex-col items-center justify-center gap-3 overflow-auto px-4"
            role="menu"
        >
            {debouncedMenu.map((item, index) => (
                <div
                    key={`choice-${item.choiceIndex}`}
                    className="w-full max-w-4xl animate-in fade-in-0 slide-in-from-bottom-[10%] fill-mode-backwards"
                    style={{ animationDelay: `${index * 150}ms` }}
                >
                    <Button
                        role="menuitem"
                        disabled={loading}
                        onClick={() => selectChoice(item)}
                        size="lg"
                        variant="secondary"
                        className="vn-choice-button min-h-16 w-full justify-start whitespace-normal rounded-2xl border border-white/14 bg-slate-950/45 px-5 py-4 text-left text-sm leading-6 text-cyan-50 shadow-[0_0_24px_rgba(111,242,255,0.08)] backdrop-blur-xl transition-all duration-200 hover:border-cyan-200/45 hover:bg-cyan-300/10 hover:text-white hover:shadow-[0_0_30px_rgba(111,242,255,0.18)] sm:text-base"
                    >
                        {item.type === "close" && <CornerDownLeft className="mt-0.5 shrink-0" />}
                        <span>{item.text}</span>
                    </Button>
                </div>
            ))}
        </div>
    );
}
