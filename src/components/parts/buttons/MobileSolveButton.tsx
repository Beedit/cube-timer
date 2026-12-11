import { Button, useOverlayState } from "@heroui/react";
import { MobileSolveModal } from "../../menus/MobileSolveModal";
import { ThreeCubeIcon } from "../icons/icons";

export const MobileSolveButton = () => {
    const modalState = useOverlayState();
    return (
        <>
            <Button
                fullWidth
                onPress={() => {
                    modalState.open();
                }}
            >
                Solves
                <ThreeCubeIcon disableAnimation isText />
            </Button>
            <MobileSolveModal modalState={modalState} />
        </>
    );
};
