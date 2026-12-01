import { Input, Label, Modal, type UseOverlayStateReturn } from "@heroui/react";
import { CogIcon } from "../parts/icons/icons";
import DefaultCategoryDropdown from "../parts/buttons/DefaultCategoryDropdown";
import { ThemeSelector } from "../parts/ThemeSelector";
import type { Dispatch, SetStateAction } from "react";

export const SettingsModal = ({ modalState, serverContent, setServerContent }: { modalState: UseOverlayStateReturn, serverContent: string, setServerContent: Dispatch<SetStateAction<string>> }) => {
    return (
        <Modal.Backdrop
            isOpen={modalState.isOpen}
            onOpenChange={(isOpen) => {
                if (!isOpen) modalState.close();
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
                            <Label isRequired={true}>Server URL</Label>
                            <Input placeholder="https://localhost:5000" defaultValue={serverContent} variant="secondary" onChange={e => setServerContent(e.target.value)} />
                            <Label>Default Category</Label>
                            <DefaultCategoryDropdown />
                            <Label>Theme</Label>
                            <ThemeSelector />
                        </div>
                    </Modal.Body>
                    <Modal.Footer />
                </Modal.Dialog>
            </Modal.Container>
        </Modal.Backdrop>
    );
};
