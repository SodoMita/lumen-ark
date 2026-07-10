import { ChoiceMenu } from "@/components/menus/choice-menus";
import { NarrationCards } from "@/components/screens/narration/narration-cards";
import { ResizableHandle, ResizablePanel, ResizablePanelGroup } from "@/components/ui/resizable";
import { QuickTools } from "@/components/quick-tools";
import { useQueryDialogue, useQuerySceneMeta } from "@/lib/query/narration-query";

export function NarrationScreen() {
    const { data: { animatedText, text } = {} } = useQueryDialogue();
    const { data: sceneMeta } = useQuerySceneMeta();
    const hasText = !!(animatedText || text);
    const theme = sceneMeta?.theme || "menu";

    return (
        <div className={`vn-theme vn-theme-${theme} absolute flex h-full w-full flex-col`}>
            <div className="pointer-events-none absolute inset-0 overflow-hidden">
                <div className="vn-grid absolute inset-0 opacity-30" />
                <div className="vn-glow vn-glow-1 absolute -left-24 top-10 h-72 w-72 rounded-full blur-3xl" />
                <div className="vn-glow vn-glow-2 absolute right-0 top-1/3 h-80 w-80 rounded-full blur-3xl" />
            </div>

            <div className="pointer-events-none absolute left-5 top-5 z-10 flex flex-col gap-2 sm:left-8 sm:top-8">
                <div className="vn-chip text-[10px] uppercase tracking-[0.35em] text-white/85">
                    Cyberworld Chronicle
                </div>
                {sceneMeta?.chapter && (
                    <div className="vn-chapter max-w-[min(75vw,34rem)] text-sm text-white/90 sm:text-base">
                        {sceneMeta.chapter}
                    </div>
                )}
            </div>

            <div className="mb-0 mx-0 flex min-h-0 flex-1 flex-col px-2 pt-20 sm:mb-4 sm:mx-10 sm:px-0 sm:pt-24 md:mx-20 lg:mx-20">
                <ResizablePanelGroup orientation="vertical">
                    <ResizablePanel>
                        <ChoiceMenu />
                    </ResizablePanel>
                    {hasText && (
                        <div className="mx-4">
                            <ResizableHandle className="bg-cyan-200/15 after:bg-cyan-100/45" />
                        </div>
                    )}
                    {hasText && (
                        <ResizablePanel defaultSize={"40%"}>
                            <NarrationCards />
                        </ResizablePanel>
                    )}
                </ResizablePanelGroup>
                {!hasText && <QuickTools />}
            </div>
        </div>
    );
}
