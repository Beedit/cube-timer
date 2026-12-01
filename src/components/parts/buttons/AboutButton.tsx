import { Button, useOverlayState } from "@heroui/react";
import { BarsIcon } from "../../icons/icons";
import { AboutModal } from "../../menus/AboutModal";

export const AboutButton = () => {
    const aboutModalState = useOverlayState();

    return (
        <>
            <Button
                onPress={() => {
                    aboutModalState.setOpen(true);
                }}
                fullWidth
            >
                About
                <BarsIcon />
            </Button>
            <AboutModal modalState={aboutModalState} />
        </>

    );
};
