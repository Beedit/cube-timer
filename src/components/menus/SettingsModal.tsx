import { FieldError, Input, Label, Modal, TextField, type UseOverlayStateReturn } from "@heroui/react";
import { CogIcon } from "../parts/icons/icons";
import DefaultCategoryDropdown from "../parts/buttons/DefaultCategoryDropdown";
import { ThemeSelector } from "../parts/ThemeSelector";
import { useState, type Dispatch, type SetStateAction } from "react";
import { checkCompatability } from "../../utils/api";
import { Status } from "../../utils/enums/Status";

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
                            <TextField
                                isRequired
                                isInvalid={!isServerValid}
                            >
                                <Label>Server URL</Label>
                                <Input
                                    // placeholder="https://localhost:5000"
                                    value={serverContent}
                                    variant="secondary"
                                    onChange={(e) => {
                                        setIsServerValid(false);
                                        setServerContent(e.target.value);
                                        setServerChanged(true);

                                        const f = async () => {
                                            const compat = await checkCompatability(e.target.value);

                                            if (compat.status == Status.Success) {
                                                return true;
                                            }

                                            return false;
                                        };

                                        f().then((status) => {
                                            setIsServerValid(status);
                                        }).catch(() => {
                                            setIsServerValid(false);
                                        });
                                    }}
                                />
                                <FieldError>
                                    Incompatible Server
                                </FieldError>
                            </TextField>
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
