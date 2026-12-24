import { useContext, useEffect, useState } from "react";
import GlassBox from "./parts/GlassBox";
import { getFormattedTimeFromMS, getAoX } from "../utils/data";
import { SolveListData } from "../utils/context/solveListData";
import { TimeData } from "../utils/context/timeData";

export default function Infobox() {
    const solveData = useContext(SolveListData);
    const timeData = useContext(TimeData);

    const [averages, setAverages] = useState<{
        ao5: string
        ao12: string
    }>({
        ao5: " Loading",
        ao12: " Loading",
    });

    useEffect(() => {
        const f = () => {
            const allSolves = solveData.toSorted((a, b) => (a.date > b.date) ? -1 : 1);
            const solves = allSolves.filter(solve => solve.category == timeData.category);
            setAverages({
                ao5: (solves.length >= 5) ? " " + getFormattedTimeFromMS(getAoX(solves.slice(0, 5), 1)) : " Do more solves!",
                ao12: (solves.length >= 12) ? " " + getFormattedTimeFromMS(getAoX(solves.slice(0, 12), 1)) : " Do more solves!",
            });
        };

        f();
    }, [solveData, timeData.category]);

    return (
        <GlassBox>
            <div className="grid grid-rows-1 grid-cols-2 w-full h-full gap-3 text-[3vw] md:text-[1.5vw] font-bold text-center">
                <div className="col-start-1 content-center-safe">
                    Ao5:
                    {averages.ao5}
                </div>
                <div className="col-start-2 content-center-safe">
                    Ao12:
                    {averages.ao12}
                </div>
            </div>
        </GlassBox>
    );
}
