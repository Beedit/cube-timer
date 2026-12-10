import { type UseOverlayStateReturn, Modal } from "@heroui/react";
import { HeartIcon, OtterIcon } from "../parts/icons/icons";
import Link from "../parts/Link";

export const AboutModal = ({ modalState }: { modalState: UseOverlayStateReturn }) => {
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
                            <OtterIcon size="2x" />
                        </Modal.Icon>
                        <Modal.Heading><b>About</b></Modal.Heading>
                    </Modal.Header>
                    <Modal.Body>
                        <p>
                            {"Made with love "}
                            <HeartIcon />
                            {" by Pip!"}
                            <br />
                            <br />
                            <Link url="https://github.com/Beedit/cube-timer">
                                Source Code
                            </Link>
                            <br />
                            <Link url="https://gaypa.ws">
                                My site
                            </Link>
                        </p>
                    </Modal.Body>
                    <Modal.Footer />
                </Modal.Dialog>
            </Modal.Container>
        </Modal.Backdrop>
    );
};
