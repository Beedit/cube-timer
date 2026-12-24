import { createContext, type ActionDispatch } from "react";
import { getSetting } from "../config";
import { isTimerTypes, type timerTypes } from "../types/timerTypes";

const configTimerType = await getSetting("timerType");

const initialTimerType = (isTimerTypes(configTimerType)) ? configTimerType : "button";

const TimerType = createContext<timerTypes>(initialTimerType);

const SetTimerType = createContext<ActionDispatch<[data: timerTypes]>>(() => {
    return;
});

export { initialTimerType, TimerType, SetTimerType };
