import { useContext } from "react";
import cstimer from "cstimer_module";
import GlassBox from "./parts/GlassBox";
import Image from "next/image";
import { TimeData } from "../utils/context/timeData";

export default function Preview() {
    const time = useContext(TimeData);
    const img = cstimer.getImage(time.scramble, time.puzzle);
    const imgData = btoa(img);

    return (
        <GlassBox>
            <div className="flex flex-1 w-full h-full place-content-center">
                <Image width="50" height="50" alt="" src={"data:image/svg+xml;base64," + imgData} className="object-cover w-auto h-full" />
            </div>
        </GlassBox>
    );
}
