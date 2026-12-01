import { Button, useOverlayState } from "@heroui/react";
import { CogIcon } from "../../icons/icons";
import { useState } from "react";
import { getSetting, updateSetting } from "../../../utils/config";
import { SettingsModal } from "../../menus/SettingsModal";

export const SettingsButton = () => {
    const settingsModalState = useOverlayState({
        onOpenChange: (isOpen) => {
            if (!isOpen) {
                closeSettingsModal();
            }
        },
    });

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
    return (
        <>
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
            <SettingsModal modalState={settingsModalState} serverContent={serverContent} setServerContent={setServerContent} />
        </>

    );
};
