import { type UseOverlayStateReturn, Modal } from "@heroui/react";
import Solves from "../Solves";

export const MobileSolveModal = ({ modalState }: { modalState: UseOverlayStateReturn }) => {
    return (
        <Modal.Backdrop
            isOpen={modalState.isOpen}
            onOpenChange={(isOpen) => {
                if (!isOpen) modalState.close();
            }}
        >
            <Modal.Container size="full">
                <Modal.Dialog>
                    <Modal.CloseTrigger />
                    <Modal.Header>
                        <Modal.Heading><b>Solves</b></Modal.Heading>
                    </Modal.Header>
                    <Modal.Body>
                        <Solves hideGlass />
                    </Modal.Body>
                    <Modal.Footer />
                </Modal.Dialog>
            </Modal.Container>
        </Modal.Backdrop>
    );
};
