import { useContext, type ReactNode } from "react";
import { useHotkeys } from "react-hotkeys-hook";
import { setDnf, setPlusTwo } from "../../utils/api";
import { Status } from "../../utils/enums/Status";
import { SolveListData, SetSolveListData } from "../../utils/context/solveListData";
import { TimeData } from "../../utils/context/timeData";

export const KeyboardShortcuts = ({ children }: { children: ReactNode }) => {
    // Contexts
    const solveList = useContext(SolveListData);
    const updateSolveList = useContext(SetSolveListData);
    const currentSolveData = useContext(TimeData);

    // Hotkeys
    /**
     * Previous solve +2
     */
    useHotkeys("mod+2", () => {
        const solves = solveList.filter(solve => solve.category == currentSolveData.category)
            .sort((a, b) => (a.date > b.date) ? 1 : -1)
            .toReversed();

        const solve = solves[0];
        const newp2 = (solve.plusTwo > 0) ? 0 : 1;
        void setPlusTwo(solve.id, newp2).then((res) => {
            if (res.status == Status.Success) {
                updateSolveList({
                    type: "editSolve",
                    data: {
                        id: solve.id,
                        data: {
                            plusTwo: newp2,
                        },
                    },
                });
            }
        });
    }, [solveList, updateSolveList, currentSolveData]);

    /**
     * Previous solve DNF
     */
    useHotkeys("mod+d", () => {
        const solves = solveList.filter(solve => solve.category == currentSolveData.category)
            .sort((a, b) => (a.date > b.date) ? 1 : -1)
            .toReversed();

        const solve = solves[0];
        const newDnf = !solve.dnf;
        void setDnf(solve.id, newDnf).then((res) => {
            if (res.status == Status.Success) {
                updateSolveList({
                    type: "editSolve",
                    data: {
                        id: solve.id,
                        data: {
                            dnf: newDnf,
                        },
                    },
                });
            }
        });
    }, [solveList, updateSolveList, currentSolveData]);

    return (
        <>
            {children}
        </>
    );
};
