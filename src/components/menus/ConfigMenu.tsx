import { Button, Modal, type UseOverlayStateReturn } from "@heroui/react";
import { CogIcon } from "../parts/icons/icons";
import { SetupServerPage } from "./config/SetupServerPage";
import { useContext, useState } from "react";
import { SetupThemePage } from "./config/SetupThemePage";
import { reloadServer } from "../../utils/data";
import { FinalPage } from "./config/FinalPage";
import { updateSetting } from "../../utils/config";
import { DefaultCategoryPage } from "./config/DefaultCategoryPage";
import { SetCategoryData } from "../../utils/context/categoryData";
import { SetSolveListData } from "../../utils/context/solveListData";

export const ConfigMenu = ({ firstTimeSetup, modalState }: { firstTimeSetup: boolean, modalState: UseOverlayStateReturn }) => {
    const setSolveListData = useContext(SetSolveListData);
    const setCategoryData = useContext(SetCategoryData);
    const [safeToContinue, setSafeToContinue] = useState(false);
    const [page, setPage] = useState(0);

    const next = () => {
        if (safeToContinue) {
            // I really would like to know why page + 1 causes problems
            let required = false;

            let c = 1;
            while (required == false) {
                if (!pages[c + page].firstTimeSetupOnly || !firstTimeSetup) {
                    setPage(c + page);
                    required = true;
                } else {
                    c++;
                }
            }
            setSafeToContinue(false);
        } else {
            return;
        }
    };

    const nextPageButton = (
        <Button onPress={() => next()} isDisabled={!safeToContinue}>
            Next
        </Button>
    );

    const finalPageButton = (
        <Button onPress={() => {
            void reloadServer(setSolveListData, setCategoryData);
            modalState.setOpen(false);
            void updateSetting("setupComplete", true);
        }}
        >
            Finish
        </Button>
    );

    const pages = [
        {
            header: "Choose a theme.",
            page: <SetupThemePage setSafeToContinue={setSafeToContinue} />,
            button: nextPageButton,
            firstTimeSetupOnly: true,
        },
        {
            header: "Set the server's URL",
            page: (
                <SetupServerPage
                    safeToContinue={safeToContinue}
                    setSafeToContinue={setSafeToContinue}
                />
            ),
            button: nextPageButton,
            firstTimeSetupOnly: false,
        },
        {
            header: "Choose a default category",
            page: (
                <DefaultCategoryPage
                    setSafeToContinue={setSafeToContinue}
                />
            ),
            button: nextPageButton,
            firstTimeSetupOnly: false,
        },
        {
            header: "Setup complete",
            page: <FinalPage />,
            button: finalPageButton,
            firstTimeSetupOnly: false,
        },
    ];

    const getPage = () => {
        return pages[page];
    };

    return (
        <Modal isOpen={modalState.isOpen}>
            <Modal.Backdrop>
                <Modal.Container size="lg">
                    <Modal.Dialog>
                        <Modal.CloseTrigger />
                        <Modal.Header>
                            <Modal.Icon>
                                <CogIcon />
                            </Modal.Icon>
                            <Modal.Heading><b>{getPage().header}</b></Modal.Heading>
                        </Modal.Header>
                        <Modal.Body>
                            <div className="grid gap-3">
                                {getPage().page}
                                <div className="">
                                    {getPage().button}
                                </div>
                            </div>
                        </Modal.Body>
                        <Modal.Footer />
                    </Modal.Dialog>
                </Modal.Container>
            </Modal.Backdrop>

        </Modal>
    );
};
