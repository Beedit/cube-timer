import { Button, useOverlayState } from "@heroui/react";
import { ConfirmDeleteMenu } from "../../menus/ConfirmDeleteMenu";
import { BinIcon } from "../icons/icons";

type variantType = "icon" | "text" | "both";

export const DeleteButton = ({ deleteFunction, variant }: { deleteFunction: () => void, variant: variantType }) => {
    const deleteModalState = useOverlayState();

    return (
        <>
            <Button
                onPress={() => {
                    deleteModalState.open();
                }}
                fullWidth
                variant="danger"
            >
                {(variant == "icon" || variant == "both") ? <BinIcon /> : ""}
                {(variant == "text" || variant == "both") ? "Delete" : ""}
            </Button>
            <ConfirmDeleteMenu modalState={deleteModalState} deleteFunction={deleteFunction} />
        </>

    );
};
