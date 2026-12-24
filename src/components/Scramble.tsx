"use client";
import { useContext, useEffect } from "react";
import GlassBox from "./parts/GlassBox";
import { getSetting } from "../utils/config";
import { isCategory } from "../utils/interfaces/Category";
import { TimeData, SetTimeData } from "../utils/context/timeData";
export default function Scramble() {
    const time = useContext(TimeData);
    const editTimeData = useContext(SetTimeData);

    useEffect(() => {
        const f = async () => {
            const defCat = await getSetting("defaultCategory");
            editTimeData({ type: "category", data: (isCategory(defCat)) ? defCat : { categoryName: "", puzzleType: "333", scrambleLength: 0 } });
            editTimeData({ type: "nextScramble" });
        };

        void f();
    }, [editTimeData]);

    return (
        <GlassBox>
            <div className="text-[1em] md:text-[1.2em] text-center font-bold h-full flex items-center justify-center">
                {time.scramble}
            </div>
        </GlassBox>
    );
}
