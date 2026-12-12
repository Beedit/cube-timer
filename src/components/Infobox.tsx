import { useContext, useEffect, useState } from "react";
import GlassBox from "./parts/GlassBox";
import { getFormattedTimeFromMS, getAoX, SolveListData, TimeData } from "../utils/data";

export default function Infobox() {
    const solveData = useContext(SolveListData);
    const timeData = useContext(TimeData);

    const [averages, setAverages] = useState<{
        ao5: number | string
        ao12: number | string
    }>({
        ao5: "",
        ao12: "",
    });

    useEffect(() => {
        const f = () => {
            const allSolves = solveData.toSorted((a, b) => (a.date > b.date) ? -1 : 1);
            const solves = allSolves.filter(solve => solve.category == timeData.category);
            setAverages({
                ao5: (solves.length >= 5) ? getAoX(solves.slice(0, 5), 1) : "Do more solves!",
                ao12: (solves.length >= 12) ? getAoX(solves.slice(0, 12), 1) : "Do more solves!",
            });
        };

        f();
    }, [solveData, timeData.category]);

    return (
        <GlassBox>
            <div className="grid grid-colums-2 w-full h-full gap-3 text-[3vw] md:text-[3vh] font-bold transition text-center">
                <div className="grid justify-center w-full h-full gap-3 col-start-1 content-center-safe">
                    <div>
                        Ao5:
                        {" " + String((typeof averages.ao5 == "number") ? getFormattedTimeFromMS(averages.ao5) : averages.ao12)}
                    </div>
                </div>
                <div className="grid justify-center w-full h-full gap-3 col-start-2 content-center-safe">
                    <div>
                        Ao12:
                        {" " + String((typeof averages.ao12 == "number") ? getFormattedTimeFromMS(averages.ao12) : averages.ao12)}
                    </div>
                </div>
            </div>
        </GlassBox>
    );
}
