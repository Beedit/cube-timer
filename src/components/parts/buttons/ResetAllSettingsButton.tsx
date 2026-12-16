import { Description } from "@heroui/react";
import { resetSettings } from "../../../utils/config";
import { DeleteButton } from "./DeleteButton";
export const ResetAllSettingsButton = () => {
    const reset = () => {
        void resetSettings();
        window.navigation.reload();
    };
    return (
        <>
            <DeleteButton variant="text" deleteFunction={reset} />
            <Description>
                This will delete ALL settings and revert them, essentially resetting the client.
            </Description>
        </>
    );
};
