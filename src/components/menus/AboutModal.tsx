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
                        <p className="leading-6">
                            {"Made with love "}
                            <HeartIcon />
                            {" by Pip!"}
                            <br />
                            <br />
                            {"This project was originally meant to be a simple timer for myself, and has ended with me learning "}
                            <Link url="https://react.dev/">
                                React
                            </Link>
                            {", "}
                            <Link url="https://v2.tauri.app/">
                                Tauri
                            </Link>
                            {", "}
                            <Link url="https://tailwindcss.com/">
                                Tailwind
                            </Link>
                            {" and learning about loads of cool projects. A full list of them is on the repository! Have a look if you're curious!"}
                            <br />
                            <br />
                            And thank you for using my project! It means a lot!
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
