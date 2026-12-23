"use client";
import Infobox from "../components/Infobox";
import Preview from "../components/Preview";
import Scramble from "../components/Scramble";
import Settings from "../components/Settings";
import Timer from "../components/Timer";

import Solves from "../components/Solves";
import { useCallback, useEffect, useRef, useState, type RefObject } from "react";
import { useTheme } from "next-themes";
import { getSetting } from "../utils/config";
import { checkCompatability } from "../utils/api";
import { Status } from "../utils/enums/Status";
import { Surface, toast, useOverlayState } from "@heroui/react";
import { Providers } from "./providers";
import { error } from "@tauri-apps/plugin-log";
import MobileDrawer from "../components/parts/MobileDrawer";
import { isValidTheme } from "../utils/types/themes";
import { isSetUp } from "../utils/data";
import { ThreeCubeIcon } from "../components/parts/icons/icons";
import { ConfigMenu } from "../components/menus/ConfigMenu";

export default function Page() {
    const { setTheme } = useTheme();
    const mainAppElementsRef = useRef<HTMLDivElement>(null);
    const loadingScreenRef = useRef<HTMLDivElement>(null);
    const [setUp, setSetUp] = useState(isSetUp);
    const [timerRunning, setTimerRunning] = useState(false);
    const [classList, setClassList] = useState("");

    const configMenuState = useOverlayState({ onOpenChange(isOpen) {
        if (!isOpen) {
            setSetUp(true);
            finishLoading();
        }
    } });

    const hideElement = (element: RefObject<HTMLElement | null>) => {
        element.current?.classList.add("hidden");
    };

    const showElement = (element: RefObject<HTMLElement | null>) => {
        element.current?.classList.remove("hidden");
    };

    const finishLoading = useCallback(() => {
        hideElement(loadingScreenRef);
        showElement(mainAppElementsRef);
    }, []);

    // Get the saved theme and apply it.
    useEffect(() => {
        const f = async () => {
            const theme = await getSetting("theme");
            if (isValidTheme(theme)) setTheme(theme);
        };
        void f();
    }, [setTheme]);

    useEffect(() => {
        const f = async () => {
            const compatible = await checkCompatability();
            if (compatible.status != Status.Success || !setUp) {
                if (compatible.status != Status.Success) {
                    toast("Incompatible server. Check that the address is correct in settings and that the server is running a compatible version. Some features may not work or behave in unexpected ways.", { variant: "danger" });
                    void error("Incompatible server: " + String(compatible.result));
                }
                configMenuState.setOpen(true);
            } else {
                finishLoading();
            }
        };

        void f();
    }, [configMenuState, finishLoading, setUp]);

    useEffect(() => {
        const f = () => {
            if (timerRunning) {
                setClassList("animate-fade-out animate-duration-200");
            } else {
                setClassList("animate-blurred-fade-in animate-duration-200");
            }
        };

        f();
    }, [timerRunning]);

    return (
        <Providers>
            <ConfigMenu firstTimeSetup={isSetUp} modalState={configMenuState} />
            <Surface className="grid grid-rows-11 grid-cols-9 gap-4 w-screen h-screen font-bold text-center" ref={loadingScreenRef}>
                <div className="row-start-5 col-start-5 content-center-safe animate-blurred-fade-in animate-duration-1000">
                    <ThreeCubeIcon size="10x" />
                </div>
                <div className="row-start-7 col-start-5 content-center-safe text-5xl animate-blurred-fade-in animate-duration-1000">
                    <h1 className="">
                        Loading
                    </h1>
                </div>
            </Surface>
            <div className="hidden" ref={mainAppElementsRef} tabIndex={0}>
                <div className="grid gap-4 w-screen h-screen p-4 grid-cols-5 grid-rows-10 md:grid-cols-9 md:grid-rows-9">
                    <div className={"col-span-5 row-start-1 col-start-1 md:col-start-4 md:col-span-3" + ` ${classList}`}><Scramble /></div>
                    <div className="col-span-5 col-start-1 row-span-3 row-start-4 md:row-start-3 md:col-start-4 md:col-span-3"><Timer mainAppReference={mainAppElementsRef} isRunning={timerRunning} setRunning={setTimerRunning} /></div>
                    <div className={"col-span-5 col-start-1 row-start-7 md:col-start-4 md:col-span-3" + ` ${classList}`}><Infobox /></div>
                    <div className={"col-span-5 col-start-1 row-span-2 row-start-9 md:row-start-8 md:col-start-4 md:col-span-3" + ` ${classList}`}><Preview /></div>
                    <div className={"hidden col-span-2 col-start-8 row-span-5 md:row-start-5 md:block" + ` ${classList}`}><Settings /></div>
                    <div className={"hidden col-span-2 col-start-1 md:row-start-1 row-span-9 md:block" + ` ${classList}`}><Solves /></div>
                </div>
                <div className="md:hidden fixed bottom-10 right-10"><MobileDrawer /></div>
            </div>
        </Providers>
    );
}
