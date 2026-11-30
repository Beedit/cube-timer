"use client";
import { useState } from "react";
import GlassBox from "./parts/GlassBox";
import { getSetting, updateSetting } from "../utils/config";
import CategoryDropdown from "./parts/CategoryDropdown";
import { Button, useOverlayState } from "@heroui/react";
import { SettingsModal } from "./menus/SettingsModal";
import { AboutModal } from "./menus/AboutModal";
import { BarsIcon, CogIcon } from "./icons/icons";

export default function Settings({ mobile }: { mobile?: boolean }) {
    const settingsModalState = useOverlayState({
        onOpenChange: (isOpen) => {
            if (!isOpen) {
                closeSettingsModal();
            }
        },
    });
    const aboutModalState = useOverlayState();
    const [serverContent, setServerContent] = useState("");

    const getSettings = async () => {
        const serverAddress = await getSetting("server");

        if (typeof serverAddress === "string") {
            setServerContent(serverAddress);
        }
    };

    async function openSettingsModal() {
        await getSettings();
    }

    function closeSettingsModal() {
        void updateSetting("server", serverContent ?? "https://localhost:5000");
    }

    const elements = (
        <>
            <div className="grid grid-cols-1 gap-2 justify-items-center">
                <CategoryDropdown />
                <Button
                    onPress={() => {
                        void openSettingsModal();
                        settingsModalState.setOpen(true);
                    }}
                    fullWidth
                >
                    Settings
                    <CogIcon text={true} />
                </Button>
                <Button
                    onPress={() => {
                        aboutModalState.setOpen(true);
                    }}
                    fullWidth
                >
                    About
                    <BarsIcon />
                </Button>
            </div>
            <SettingsModal modalState={settingsModalState} serverContent={serverContent} setServerContent={setServerContent} />
            <AboutModal modalState={aboutModalState} />
        </>
    );

    return (mobile)
        ? (elements)
        : (
            <GlassBox>
                {elements}
            </GlassBox>
        );
}
