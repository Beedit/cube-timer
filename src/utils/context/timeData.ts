import { createContext, type ActionDispatch } from "react";
import type { TimeAction } from "../interfaces/actions/TimeAction";
import type { Time } from "../interfaces/Time";
import { isCategory } from "../interfaces/Category";
import cstimer from "cstimer_module";

const timeInitialState: Time = {
    time: 0,
    date: 0,
    scramble: "",
    category: "",
    puzzle: "333",
};

const TimeData = createContext<Time>(timeInitialState);

const SetTimeData = createContext<ActionDispatch<[action: TimeAction]>>(() => {
    return;
});

const updateTimeData = (currentState: Time, action: TimeAction) => {
    switch (action.type) {
        case "time":
            if (typeof action.data === "number") {
                return { ...currentState, time: action.data };
            }
            return currentState;
        case "date":
            if (typeof action.data === "number") {
                return { ...currentState, date: action.data };
            }
            return currentState;
        case "scramble":
            if (typeof action.data === "string") {
                return { ...currentState, scramble: action.data };
            }
            return currentState;
        case "category": {
            if (isCategory(action.data)) {
                const cat = action.data;
                return { ...currentState, category: cat.categoryName, puzzle: cat.puzzleType };
            }
            return { ...currentState };
        }
        case "nextScramble": {
            if (typeof currentState.puzzle === "string") {
                return { ...currentState, scramble: cstimer.getScramble(currentState.puzzle) };
            }
            return { ...currentState };
        }
    }
};

export { timeInitialState, TimeData, SetTimeData, updateTimeData };
