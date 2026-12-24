import { type UseOverlayStateReturn, Button, Input, Modal, TextArea, toast, ToggleButton } from "@heroui/react";
import { type Solve } from "../../utils/interfaces/Solve";
import { BinIcon, NoIcon, ThreeCubeIcon } from "../parts/icons/icons";
import { getFormattedTimeFromMS, getFormattedTime } from "../../utils/data";
import { deleteSolve, setDnf, setNote, setPlusTwo, setScramble } from "../../utils/api";
import * as he from "he";
import { useContext, useState } from "react";
import { Status } from "../../utils/enums/Status";
import { SetSolveListData } from "../../utils/context/solveListData";

export const SolveMenu = ({ modalState, solve }: { modalState: UseOverlayStateReturn, solve: Solve }) => {
    const setSolveListData = useContext(SetSolveListData);
    const [plusTwoCount, setPlusTwoCount] = useState(solve.plusTwo);
    const [scrambleText, setScrambleText] = useState(solve.scramble);
    const [noteText, setNoteText] = useState(solve.note);

    const updateSolve = async (solve: Solve) => {
        const p2res = await setPlusTwo(solve.id, plusTwoCount);
        const nres = await setNote(solve.id, noteText);
        const sres = await setScramble(solve.id, scrambleText);
        if (p2res.status == Status.Success && nres.status == Status.Success && sres.status == Status.Success) {
            setSolveListData({
                type: "editSolve",
                data: {
                    id: solve.id,
                    data: {
                        plusTwo: plusTwoCount,
                        note: noteText,
                        scramble: scrambleText,
                    },
                },
            });
        } else {
            toast("Failed to save solve information. Please try again", { variant: "danger" });
        }
    };

    return (
        <Modal.Backdrop
            isOpen={modalState.isOpen}
            onOpenChange={(isOpen: boolean) => {
                if (!isOpen) {
                    void updateSolve(solve);
                    modalState.close();
                }
            }}
        >
            <Modal.Container size="lg">
                <Modal.Dialog>
                    <Modal.CloseTrigger />
                    <Modal.Header>
                        <Modal.Icon>
                            <ThreeCubeIcon />
                        </Modal.Icon>
                        <Modal.Heading>
                            <b>
                                {`Solve${(solve.id) ? " " + solve.id : ""}: ${getFormattedTime(solve)} on ${new Date(solve.date).toLocaleDateString()}`}
                            </b>
                            <br />
                            {`Real Time: ${getFormattedTimeFromMS(solve.time)}`}
                            {(solve.plusTwo > 0) ? <br /> : ""}
                            {((solve.plusTwo > 0) ? `+${solve.plusTwo} * 2 seconds` : "")}
                            {(solve.dnf) ? <br /> : ""}
                            {(solve.dnf) ? "DNF" : ""}
                        </Modal.Heading>
                    </Modal.Header>
                    <Modal.Body className="grid grid-cols-3 gap-3">
                        <Input
                            fullWidth
                            className="col-span-full"
                            defaultValue={he.decode(solve.scramble)}
                            variant="secondary"
                            onChange={(e) => {
                                setScrambleText(e.target.value);
                            }}
                        >
                        </Input>
                        <Input type="number" min={0} max={9} fullWidth defaultValue={solve.plusTwo} variant="secondary" onChange={e => setPlusTwoCount(Number(e.target.value))}>
                        </Input>
                        <ToggleButton
                            defaultSelected={solve.dnf}
                            onChange={(isSelected) => {
                                setSolveListData({
                                    type: "editSolve",
                                    data: {
                                        id: solve.id,
                                        data: {
                                            dnf: isSelected,
                                        },
                                    },
                                });
                                void setDnf(solve.id, isSelected);
                            }}
                            fullWidth
                        >
                            <NoIcon />
                            Set DNF
                        </ToggleButton>
                        <Button
                            fullWidth
                            variant="danger"
                            onPress={() => {
                                void deleteSolve(solve.id);
                                setSolveListData({
                                    type: "remove",
                                    data: solve,
                                });
                                modalState.close();
                            }}
                        >
                            <BinIcon />
                            Delete
                        </Button>
                        <TextArea defaultValue={solve.note} className="col-span-full" variant="secondary" onChange={e => setNoteText(e.target.value)} />
                    </Modal.Body>
                    <Modal.Footer />
                </Modal.Dialog>
            </Modal.Container>
        </Modal.Backdrop>
    );
};
