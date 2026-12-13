import { type UseOverlayStateReturn, Button, Description, Modal } from "@heroui/react";
import { BinIcon } from "../parts/icons/icons";

export const ConfirmDeleteMenu = ({ modalState, deleteFunction }: { modalState: UseOverlayStateReturn, deleteFunction: () => void }) => {
    return (
        <Modal.Backdrop
            isOpen={modalState.isOpen}
            onOpenChange={(isOpen) => {
                if (!isOpen) modalState.close();
            }}
            className="transition-all"
        >
            <Modal.Container size="lg" className="transition-all">
                <Modal.Dialog>
                    <Modal.CloseTrigger onPress={() => modalState.close()} />
                    <Modal.Header>
                        <Modal.Icon>
                            <BinIcon size="2x" isText={false} />
                        </Modal.Icon>
                        <Modal.Heading><b>Are you sure?</b></Modal.Heading>
                    </Modal.Header>
                    <Modal.Body className="grid grid-cols-2 gap-3">
                        <div className="row-start-1 col-span-2">
                            <Description>
                                This will be deleted
                                {" "}
                                <b>forever!</b>
                                {" "}
                                (a very long time!)
                            </Description>
                        </div>
                        <Button
                            onPress={() => {
                                deleteFunction();
                                modalState.close();
                            }}
                            variant="danger"
                            fullWidth
                            className="col-start-1 row-start-2"
                        >
                            <BinIcon />
                            Delete
                        </Button>
                        <Button onPress={() => modalState.close()} variant="secondary" fullWidth className="col-start-2 row-start-2">
                            Go back
                        </Button>
                    </Modal.Body>
                    <Modal.Footer />
                </Modal.Dialog>
            </Modal.Container>
        </Modal.Backdrop>
    );
};
