import { Button, useOverlayState } from "@heroui/react";
import { CogIcon } from "../icons/icons";
import { useContext, useState } from "react";
import { getSetting, updateSetting } from "../../../utils/config";
import { SettingsModal } from "../../menus/SettingsModal";
import { reloadServer } from "../../../utils/data";
import { info } from "@tauri-apps/plugin-log";
import { SetCategoryData } from "../../../utils/context/categoryData";
import { SetSolveListData } from "../../../utils/context/solveListData";

export const SettingsButton = () => {
    const settingsModalState = useOverlayState({
        onOpenChange: (isOpen) => {
            if (!isOpen) {
                closeSettingsModal();
            }
        },
    });

    const [serverContent, setServerContent] = useState("");
    const [serverChanged, setServerChanged] = useState(false);

    const setSolveList = useContext(SetSolveListData);
    const setCategoryList = useContext(SetCategoryData);

    const getSettings = async () => {
        const serverAddress = await getSetting("server");

        if (typeof serverAddress === "string") {
            setServerContent(serverAddress);
        }
    };

    const openSettingsModal = async () => {
        await getSettings();
    };

    const closeSettingsModal = () => {
        void info("Setting new server: " + (serverContent ?? "https://localhost:5000"));
        void updateSetting("server", serverContent ?? "https://localhost:5000");

        if (serverChanged == true) {
            void reloadServer(setSolveList, setCategoryList);
        }

        setServerChanged(false);
    };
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
                <CogIcon isText />
            </Button>
            <SettingsModal modalState={settingsModalState} serverContent={serverContent} setServerContent={setServerContent} setServerChanged={setServerChanged} />
        </>

    );
};
