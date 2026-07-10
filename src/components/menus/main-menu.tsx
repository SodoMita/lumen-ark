import packageJson from "@/../package.json";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Spinner } from "@/components/ui/spinner";
import { Tooltip, TooltipContent, TooltipTrigger } from "@/components/ui/tooltip";
import {
    CANVAS_UI_LAYER_NAME,
    INTERFACE_DATA_USE_QUERY_KEY,
    overlayTextShadowClass,
} from "@/constants";
import { useSetSearchParamState } from "@/lib/hooks/navigation-hooks";
import { useGameProps } from "@/lib/hooks/props-hooks";
import { useQueryLastSave } from "@/lib/query/save-query";
import { InterfaceSettings } from "@/lib/stores/interface-settings-store";
import { cn } from "@/lib/utils";
import { loadSave } from "@/lib/utils/save-utility";
import { canvas, Game, ImageSprite } from "@drincs/pixi-vn";
import { useHotkeys } from "@tanstack/react-hotkeys";
import { useQueryClient } from "@tanstack/react-query";
import { AlertCircle, CirclePlay, Play, Save, Settings } from "lucide-react";
import { useCallback, useEffect, useRef, useState } from "react";
import { useTranslation } from "react-i18next";
import { toast } from "sonner";

const menuButtonClass =
    "justify-start rounded-xl border border-white/14 bg-slate-950/38 text-cyan-50 shadow-[0_0_22px_rgba(111,242,255,0.10)] backdrop-blur-xl hover:scale-[1.02] hover:border-cyan-200/40 hover:bg-cyan-300/10 focus-visible:scale-[1.02] transition-all duration-150 ease-out";

export function MainMenu() {
    const gameProps = useGameProps();
    const { uiTransition: t, navigate } = gameProps;
    const setSettings = useSetSearchParamState<boolean>("settings");
    const setSettingsTab = useSetSearchParamState<string>("settings_tab");
    const [loading, setLoading] = useState(false);
    const menuRef = useRef<HTMLDivElement>(null);

    function getMenuItems(): HTMLButtonElement[] {
        if (!menuRef.current) return [];
        return Array.from(
            menuRef.current.querySelectorAll<HTMLButtonElement>(
                "button[role='menuitem']:not(:disabled)",
            ),
        );
    }

    function focusMenuItem(direction: "up" | "down" | "home" | "end") {
        const items = getMenuItems();
        if (!items.length) return;

        const active = document.activeElement as HTMLElement;
        const currentIndex = items.indexOf(active as HTMLButtonElement);

        let next = -1;
        if (direction === "down") {
            next = currentIndex < items.length - 1 ? currentIndex + 1 : 0;
        } else if (direction === "up") {
            next = currentIndex > 0 ? currentIndex - 1 : items.length - 1;
        } else if (direction === "home") {
            next = 0;
        } else if (direction === "end") {
            next = items.length - 1;
        }
        if (next !== -1) {
            items[next].focus();
        }
    }

    useHotkeys([
        {
            hotkey: "ArrowDown",
            callback: () => focusMenuItem("down"),
            options: {
                preventDefault: true,
                meta: {
                    name: t("menu_navigation"),
                    description: t("menu_navigation_down_description"),
                },
            },
        },
        {
            hotkey: "ArrowUp",
            callback: () => focusMenuItem("up"),
            options: {
                preventDefault: true,
                meta: {
                    name: t("menu_navigation"),
                    description: t("menu_navigation_up_description"),
                },
            },
        },
        {
            hotkey: "Home",
            callback: () => focusMenuItem("home"),
            options: {
                preventDefault: true,
                meta: {
                    name: t("menu_navigation"),
                    description: t("menu_navigation_home_description"),
                },
            },
        },
        {
            hotkey: "End",
            callback: () => focusMenuItem("end"),
            options: {
                preventDefault: true,
                meta: {
                    name: t("menu_navigation"),
                    description: t("menu_navigation_end_description"),
                },
            },
        },
    ]);

    useEffect(() => {
        InterfaceSettings.setHidden(false);
        const bg = new ImageSprite(
            {
                width: 1920,
                height: 1080,
                x: 0,
                y: 0,
            },
            "background_main_menu",
        );
        bg.load();
        const layer = canvas.getLayer(CANVAS_UI_LAYER_NAME);
        if (layer) {
            layer.addChild(bg);
        }

        const firstItem = menuRef.current?.querySelector<HTMLButtonElement>(
            "button[role='menuitem']:not(:disabled)",
        );
        firstItem?.focus();

        return () => {
            canvas.getLayer(CANVAS_UI_LAYER_NAME)?.removeChildren();
        };
    }, []);

    return (
        <div className="vn-theme vn-theme-menu relative flex h-full w-full items-center justify-start overflow-hidden p-3 sm:p-6 md:p-10">
            <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_20%_20%,rgba(255,255,255,0.16),transparent_26%),radial-gradient(circle_at_80%_30%,rgba(111,242,255,0.16),transparent_22%),linear-gradient(180deg,rgba(6,10,28,0.12),rgba(6,10,28,0.55))]" />
            <div className="pointer-events-none absolute inset-0 vn-grid opacity-30" />

            <div className="relative z-10 grid w-full max-w-6xl gap-6 lg:grid-cols-[1.05fr_0.95fr] lg:items-end">
                <div className="pointer-events-none space-y-4 px-2 sm:px-4">
                    <div className="vn-chip inline-flex text-[10px] uppercase tracking-[0.35em] text-cyan-50/90">
                        PixiVN Visual Novel
                    </div>
                    <h1 className="text-4xl font-semibold tracking-[0.08em] text-white sm:text-5xl xl:text-6xl">
                        Lumen Ark:
                        <span className="mt-2 block bg-gradient-to-r from-white via-cyan-100 to-fuchsia-200 bg-clip-text text-transparent">
                            The Second Harvest
                        </span>
                    </h1>
                    <p className="max-w-2xl text-sm leading-7 text-cyan-50/80 sm:text-base">
                        A long romantic mystery VN in a sacred cyberworld of false paradise, shifting loyalties,
                        private conspiracies, forbidden memory-tech, and four dangerous women who may each be
                        your salvation or your ruin.
                    </p>
                </div>

                <Card className="relative z-10 w-full max-w-md justify-self-start border-white/15 bg-background/16 shadow-[0_0_40px_rgba(111,242,255,0.14)] backdrop-blur-xl animate-in fade-in slide-in-from-left-10 duration-500 ease-out fill-mode-both">
                    <div className="pointer-events-none absolute inset-x-6 top-0 h-px bg-cyan-100/40" />
                    <CardContent ref={menuRef} role="menu" className="flex flex-col gap-3 pt-6">
                        <div className="mb-2">
                            <p className="text-xs uppercase tracking-[0.3em] text-cyan-100/70">Entry Node</p>
                            <p className="text-sm text-white/70">Choose a route into the city.</p>
                        </div>
                        <ContinueMenuButton disabled={loading} onLoadingChange={setLoading} />

                        <Button
                            role="menuitem"
                            onClick={async () => {
                                setLoading(true);
                                try {
                                    await Game.start("start", gameProps);
                                    await gameProps.invalidateInterfaceData();
                                    await navigate({ to: "/game/narration" });
                                } finally {
                                    setLoading(false);
                                }
                            }}
                            disabled={loading}
                            className={menuButtonClass}
                        >
                            <Play className="size-4" />
                            {t("start")}
                        </Button>

                        <Button
                            role="menuitem"
                            onClick={() => {
                                setSettings(true);
                                setSettingsTab("menus/save-load");
                            }}
                            disabled={loading}
                            variant="outline"
                            className={menuButtonClass}
                        >
                            <Save className="size-4" />
                            {t("load")}
                        </Button>

                        <Button
                            role="menuitem"
                            onClick={() => setSettings(true)}
                            disabled={loading}
                            variant="outline"
                            className={menuButtonClass}
                        >
                            <Settings className="size-4" />
                            {t("settings")}
                        </Button>

                        {loading ? (
                            <div
                                className="flex items-center justify-end pt-1 text-muted-foreground"
                                aria-live="polite"
                            >
                                <Spinner />
                                <span className="sr-only">Loading</span>
                            </div>
                        ) : null}
                    </CardContent>
                </Card>
            </div>

            <div className="absolute bottom-3 right-3 z-0 text-right pointer-events-none">
                <p className={cn("text-xs font-semibold text-white", overlayTextShadowClass)}>
                    {packageJson.name}
                </p>
                <p className={cn("text-[0.65rem] text-white/80", overlayTextShadowClass)}>
                    v{packageJson.version}
                </p>
            </div>
        </div>
    );
}

export function ContinueMenuButton({
    disabled = false,
    onLoadingChange,
}: {
    disabled?: boolean;
    onLoadingChange?: (loading: boolean) => void;
}) {
    const { data: lastSave = null, isLoading } = useQueryLastSave();
    const { t } = useTranslation(["ui"]);
    const queryClient = useQueryClient();
    const [loading, setLoading] = useState(false);
    const hasRefreshSave = lastSave?.id === -1;

    const handleClick = useCallback(() => {
        if (!lastSave) return;
        setLoading(true);
        onLoadingChange?.(true);
        loadSave(lastSave)
            .then(() =>
                queryClient.invalidateQueries({
                    queryKey: [INTERFACE_DATA_USE_QUERY_KEY],
                }),
            )
            .catch((e) => {
                toast.error(t("fail_load"));
                console.error(e);
            })
            .finally(() => {
                setLoading(false);
                onLoadingChange?.(false);
            });
    }, [lastSave, queryClient, t, onLoadingChange]);

    const isDisabled = (!isLoading && !lastSave) || loading || disabled;

    const buttonContent = (
        <>
            {isLoading || loading ? (
                <Spinner className="size-4" />
            ) : (
                <CirclePlay className="size-4" />
            )}
            {t("continue")}
            {hasRefreshSave ? (
                <AlertCircle aria-hidden="true" className="ml-1 size-4 text-orange-500" />
            ) : null}
        </>
    );

    if (hasRefreshSave) {
        return (
            <Tooltip>
                <TooltipTrigger
                    render={
                        <Button
                            role="menuitem"
                            onClick={handleClick}
                            disabled={isDisabled}
                            className={menuButtonClass}
                        >
                            {buttonContent}
                        </Button>
                    }
                />
                <TooltipContent>{t("continue_refresh_save_tooltip")}</TooltipContent>
            </Tooltip>
        );
    }

    return (
        <Button
            role="menuitem"
            onClick={handleClick}
            disabled={isDisabled}
            className={menuButtonClass}
        >
            {buttonContent}
        </Button>
    );
}
