import { Label, Modal, type UseOverlayStateReturn } from "@heroui/react";
import { CogIcon } from "../parts/icons/icons";
import DefaultCategoryDropdown from "../parts/buttons/DefaultCategoryDropdown";
import { ThemeSelector } from "../parts/ThemeSelector";
import { useState, type Dispatch, type SetStateAction } from "react";
import { ServerURLInput } from "../parts/ServerURLInput";
import { ResetAllSettingsButton } from "../parts/buttons/ResetAllSettingsButton";
import { TimerSelector } from "../parts/TimerSelector";

export const SettingsModal = ({ modalState, serverContent, setServerContent, setServerChanged }: { modalState: UseOverlayStateReturn, serverContent: string, setServerContent: Dispatch<SetStateAction<string>>, setServerChanged: Dispatch<SetStateAction<boolean>> }) => {
    const [isServerValid, setIsServerValid] = useState(true);

    return (
        <Modal.Backdrop
            isOpen={modalState.isOpen}
            onOpenChange={(isOpen) => {
                if (isOpen != true && isServerValid) {
                    modalState.close();
                } else {
                    return;
                }
            }}
        >
            <Modal.Container size="lg">
                <Modal.Dialog>
                    <Modal.CloseTrigger />
                    <Modal.Header>
                        <Modal.Icon>
                            <CogIcon />
                        </Modal.Icon>
                        <Modal.Heading><b>Settings</b></Modal.Heading>
                    </Modal.Header>
                    <Modal.Body>
                        <div className="grid grid-cols-1 gap-3">
                            <ServerURLInput serverContent={serverContent} setServerContent={setServerContent} setServerChanged={setServerChanged} isServerValid={isServerValid} setIsServerValid={setIsServerValid} />
                            <Label>Default Category</Label>
                            <DefaultCategoryDropdown />
                            <Label>Theme</Label>
                            <ThemeSelector />
                            <Label>Timer Style</Label>
                            <TimerSelector />
                            <Label>Reset All Settings</Label>
                            <ResetAllSettingsButton />
                        </div>
                    </Modal.Body>
                    <Modal.Footer />
                </Modal.Dialog>
            </Modal.Container>
        </Modal.Backdrop>
    );
};
