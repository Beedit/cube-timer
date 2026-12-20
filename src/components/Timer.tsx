"use client";
import { useCallback, useContext, useEffect, useRef, useState, type Dispatch, type RefObject, type SetStateAction } from "react";
import GlassBox from "./parts/GlassBox";
import { getSolveByID, submit } from "../utils/api";
import { getFormattedTimeFromMS, SetSolveListData, SetTimeData, TimeData } from "../utils/data";
import { Status } from "../utils/enums/Status";
import { isSolve } from "../utils/interfaces/Solve";
import { toast } from "@heroui/react";
import { error } from "@tauri-apps/plugin-log";

export default function Timer({ isRunning, setRunning, mainAppReference }: { isRunning: boolean, setRunning: Dispatch<SetStateAction<boolean>>, mainAppReference: RefObject<HTMLDivElement | null> }) {
    // Context
    const timeData = useContext(TimeData);
    const setTimeData = useContext(SetTimeData);
    const updateSolveList = useContext(SetSolveListData);
    // Checks if the timer has just been stopped and makes sure that you cant hold space down and start another time from one time to another
    const [justFinishedSolve, setJustFinishedSolve] = useState(false);
    // Current time stuff
    const [localTime, setTime] = useState(0);
    const timeRef = useRef(0);
    const interval = useRef<NodeJS.Timeout>(undefined);
    const spaceTime = useRef(0);
    const spaceStartTime = useRef(NaN);

    // Refs
    const timerElement = useRef<HTMLDivElement>(null);

    /**
     * Starts the timer
     */
    const startTimer = useCallback(() => {
        spaceStartTime.current = NaN;
        spaceTime.current = NaN;
        setRunning(false);
        setTime(0);
        timeRef.current = Date.now();
        setRunning(true);
    }, [setRunning]);

    /**
     * Stops the timer and submits the time
     */
    const stopTimer = useCallback(async () => {
        setRunning(false);

        const solveID = await submit(localTime, Date.now(), timeData.category, timeData.scramble);
        if (solveID.status == Status.Success && typeof solveID.result === "number") {
            const solve = await getSolveByID(solveID.result);
            if (solve.status == Status.Success && isSolve(solve.result)) {
                updateSolveList({
                    type: "add",
                    data: solve.result,
                });
            }
        } else {
            toast("Failed to submit solve. Check the console for details.", { variant: "danger" });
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
    }, [setRunning, localTime, timeData.category, timeData.scramble, setTimeData, updateSolveList]);

    useEffect(() => {
        if (isRunning) {
            interval.current = setInterval(() => {
                setTime(Date.now() - timeRef.current);
            }, 10);
        }

        return () => {
            clearInterval(interval.current);
        };
    }, [isRunning]);

    /**
     * Handles recording how long the spacebar has been held down for
     */
    useEffect(() => {
        const f = (key: KeyboardEvent) => {
            if (key.code == "Space" && !justFinishedSolve && key.target == mainAppReference.current) {
                if (Number.isNaN(spaceStartTime.current)) {
                    spaceStartTime.current = Date.now();
                }
                spaceTime.current = Date.now() - spaceStartTime.current;
            }
        };

        document.addEventListener("keydown", f);
        return () => {
            document.removeEventListener("keydown", f);
        };
    }, [mainAppReference, justFinishedSolve]);

    /**
     * Handles the changing of colours of the timer text
     */
    useEffect(() => {
        const f = (key: KeyboardEvent) => {
            if (key.code == "Space" && !justFinishedSolve && key.target == mainAppReference.current) {
                if (spaceTime.current > 500) {
                    timerElement.current!.classList.remove("text-red-500");
                    timerElement.current!.classList.add("text-emerald-700");
                } else {
                    timerElement.current!.classList.add("scale-95", "text-red-500");
                }
            }
        };

        document.addEventListener("keydown", f);

        return () => {
            document.removeEventListener("keydown", f);
        };
    }, [mainAppReference, justFinishedSolve]);

    /**
     * Handles stopping the timer and the justFinishedSolve boolean
     */
    useEffect(() => {
        const f = (key: KeyboardEvent) => {
            if (key.code == "Space" && isRunning && !key.repeat) {
                setJustFinishedSolve(true);
                void stopTimer();
            }
            return;
        };

        document.addEventListener("keydown", f, { once: true });

        return () => {
            document.removeEventListener("keydown", f);
        };
    }, [isRunning, stopTimer]);

    /**
     * Handles starting the timer
     */
    useEffect(() => {
        const f = (key: KeyboardEvent) => {
            if (key.code == "Space") {
                setJustFinishedSolve(false);
                if (spaceTime.current > 500) {
                    startTimer();
                }
                spaceStartTime.current = NaN;
                spaceTime.current = NaN;
                timerElement.current!.classList.remove("scale-95", "text-red-500", "text-emerald-700");
            }
            return;
        };

        document.addEventListener("keyup", f);

        return () => {
            document.removeEventListener("keyup", f);
        };
    }, [startTimer]);

    return (
        <GlassBox>
            <div className="text-[6vw] font-bold h-full flex items-center justify-center" ref={timerElement}>
                {getFormattedTimeFromMS(localTime)}
            </div>
        </GlassBox>
    );
}
