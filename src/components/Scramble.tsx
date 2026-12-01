"use client";
import { useContext, useEffect } from "react";
import GlassBox from "./parts/GlassBox";
import { SetTimeData, TimeData } from "../utils/data";
import { getSetting } from "../utils/config";
import { isCategory } from "../utils/interfaces/Category";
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
            <div className="text-[1.5rem] md:text-[1.5vh] text-center font-bold h-full flex items-center justify-center transition">
                {time.scramble}
            </div>
        </GlassBox>
    );
}
