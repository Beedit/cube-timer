"use client";
import { useContext, useEffect, useRef } from "react";
import GlassBox from "./parts/GlassBox";
import { getSetting } from "../utils/config";
import { isCategory } from "../utils/interfaces/Category";
import { TimeData, SetTimeData } from "../utils/context/timeData";
import { RotateIcon } from "./parts/icons/icons";
import { Button } from "@heroui/react";
export default function Scramble() {
    const time = useContext(TimeData);
    const editTimeData = useContext(SetTimeData);
    const refreshButtonRef = useRef<HTMLButtonElement>(null);

    useEffect(() => {
        const f = async () => {
            const defCat = await getSetting("defaultCategory");
            editTimeData({ type: "category", data: (isCategory(defCat)) ? defCat : { categoryName: "", puzzleType: "333", scrambleLength: 0 } });
            editTimeData({ type: "nextScramble" });
        };

        void f();
    }, [editTimeData]);

    const refreshScramble = () => {
        editTimeData({ type: "nextScramble" });
        refreshButtonRef.current?.blur();
    };

    return (
        <GlassBox>
            <div className="grid grid-cols-10 h-full flex items-center justify-center">
                <div className="text-[1em] md:text-[1.2em] text-center font-bold h-full flex items-center justify-center col-span-9">
                    {time.scramble}
                </div>
                <div>
                    <Button ref={refreshButtonRef} onPress={refreshScramble}>
                        <RotateIcon />
                    </Button>
                </div>
            </div>
        </GlassBox>
    );
}
