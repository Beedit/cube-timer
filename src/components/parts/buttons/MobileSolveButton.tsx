import { Button, useOverlayState } from "@heroui/react";
import { MobileSolveModal } from "../../menus/MobileSolveModal";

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
            </Button>
            <MobileSolveModal modalState={modalState} />
        </>
    );
};
