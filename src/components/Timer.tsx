"use client";
import { useCallback, useContext, useEffect, useState, type Dispatch, type ReactNode, type RefObject, type SetStateAction } from "react";
import GlassBox from "./parts/GlassBox";
import { ButtonTimer } from "./parts/timers/ButtonTimer";
import { toast } from "@heroui/react";
import { submit, getSolveByID, setPlusTwo } from "../utils/api";
import { Status } from "../utils/enums/Status";
import { isSolve } from "../utils/interfaces/Solve";
import { error } from "@tauri-apps/plugin-log";
import { InputTimer } from "./parts/timers/InputTimer";
import { SetSolveListData } from "../utils/context/solveListData";
import { TimeData, SetTimeData } from "../utils/context/timeData";
import { TimerType } from "../utils/context/timerTypeData";
import { SpeedstacksTimer } from "./parts/timers/SpeedstacksTimer";

export default function Timer({ isRunning, setRunning, mainAppReference }: { isRunning: boolean, setRunning: Dispatch<SetStateAction<boolean>>, mainAppReference: RefObject<HTMLDivElement | null> }) {
    const timerType = useContext(TimerType);
    const [timerElement, setTimerElement] = useState<ReactNode>(undefined);

    // Context
    const timeData = useContext(TimeData);
    const setTimeData = useContext(SetTimeData);
    const updateSolveList = useContext(SetSolveListData);

    const submitSolve = useCallback(async (localTime: number, plusTwo?: boolean) => {
        const solveID = await submit(localTime, Date.now(), timeData.category, timeData.scramble);
        if (solveID.status == Status.Success && typeof solveID.result === "number") {
            const solve = await getSolveByID(solveID.result);
            if (solve.status == Status.Success && isSolve(solve.result)) {
                if (plusTwo) {
                    solve.result.plusTwo = 1;
                    void setPlusTwo(solve.result.id, 1);
                }
                updateSolveList({
                    type: "add",
                    data: solve.result,
                });
            }
        } else {
            toast("Failed to submit solve. Check the log for details.", { variant: "danger" });
            void error("Failed to submit time: " + String(solveID.result));
        }
        setTimeData({
            type: "time",
            data: localTime,
        });
        setTimeData({
            type: "date",
            data: Date.now(),
        });
        setTimeData({ type: "nextScramble" });
    }, [setTimeData, timeData.category, timeData.scramble, updateSolveList]);

    useEffect(() => {
        const f = () => {
            switch (timerType) {
                case "button": {
                    setTimerElement(<ButtonTimer isRunning={isRunning} setRunning={setRunning} mainAppReference={mainAppReference} submitSolve={submitSolve} />);
                    break;
                }
                case "speedstacks": {
                    setTimerElement(<SpeedstacksTimer isRunning={isRunning} setRunning={setRunning} submitSolve={submitSolve} />);
                    break;
                }
                case "input": {
                    setTimerElement(<InputTimer submitSolve={submitSolve} />);
                    break;
                }
            }
        };

        f();
    }, [isRunning, mainAppReference, setRunning, submitSolve, timerType]);

    return (
        <GlassBox>
            {timerElement}
        </GlassBox>
    );
}
