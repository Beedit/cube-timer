import type { TimeAction } from "./interfaces/actions/TimeAction";
import cstimer from "cstimer_module";
import type { Time } from "./interfaces/Time";
import { isCategory, isCategoryArray, type Category } from "./interfaces/Category";
import { type CategoryAction } from "./interfaces/actions/CategoryAction";
import { getAllCategories, getAllSolves } from "./api";
import { Status } from "../utils/enums/Status";
import { createContext, type ActionDispatch } from "react";
import type { SolveListAction } from "./interfaces/actions/SolveListAction";
import { getRealTime, isSolve, isSolveArray, type Solve } from "./interfaces/Solve";
import confetti from "@hiseb/confetti";
import type { Result } from "./interfaces/Result";
import { getSetting } from "./config";
import { platform } from "@tauri-apps/plugin-os";
import { isTimerTypes, type timerTypes } from "./types/timerTypes";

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

const updateCategories = (currentState: Category[], action: CategoryAction) => {
    switch (action.type) {
        case "add": {
            if (isCategory(action.data)) {
                return [...currentState, action.data];
            }
            return currentState;
        }
        case "remove":
            return currentState.filter(item => item.categoryName != action.data);
        case "clear":
            return [];
    }
};

const updateSolveList = (currentState: Solve[], action: SolveListAction) => {
    switch (action.type) {
        case "add": {
            if (isSolve(action.data)) {
                // Check if it is the fastest solve
                const sol = getBestSolve(action.data.category, currentState);
                if (sol.status == Status.Success && isSolve(sol.result) && sol.result.time > action.data.time) {
                    confetti({ size: 3, velocity: 500, fade: true, count: 500 });
                }
                return [...currentState, action.data];
            }
            return currentState;
        }
        case "remove": {
            if (action.data?.id) {
                const id = action.data.id;
                return currentState.filter(item => item.id != id);
            }

            return currentState;
        }
        case "editSolve": {
            if (action.data?.id) {
                const id = action.data.id;
                const x = currentState.find(solve => solve.id == id);
                if (!isSolve(action.data) && action.data.data && x) {
                    return [...currentState.filter(item => item.id != id), {
                        ...x,
                        ...action.data.data,
                    }].sort((a, b) => (a.date > b.date) ? 1 : -1);
                }
            }
            return currentState;
        }
        case "clear":
            return [];
        default:
            return currentState;
    }
};

/**
 * Formats the time when given in ms
 * @returns Time formatted in MM:SS:MsMs
 */
const getFormattedTimeFromMS = (time: number) => {
    if (Number.isNaN(time)) {
        return "DNF";
    }
    const minutes = Math.floor(time / 60000);
    const seconds = Math.floor((time % 60000) / 1000);
    const milliseconds = Math.floor(time % 60000) % 1000;

    const formattedMins = minutes.toString().padStart(2, "0");
    const formattedSecs = seconds.toString().padStart(2, "0");
    const formattedMs = milliseconds.toString().padStart(3, "0").substring(0, 2);

    return `${(formattedMins == "00") ? "" : `${formattedMins}:`}${formattedSecs}.${formattedMs}`;
};

/**
 * Gets the avereage time
 * @param times The list of solves
 * @param removeFromEachEnd The number of solves to remove from each end
 * @returns The average
 */
const getAoX = (times: Solve[], removeFromEachEnd: number) => {
    times.sort((a, b) => {
        const aTime = (a.dnf) ? Infinity : getRealTime(a);
        const bTime = (b.dnf) ? Infinity : getRealTime(b);

        return (aTime > bTime) ? 1 : -1;
    });
    times = times.slice(removeFromEachEnd).slice(0, -removeFromEachEnd);

    return getMean(times);
};

const getMean = (times: Solve[]) => {
    let dnf = false;
    let c = 0;

    times.forEach((time) => {
        if (time.dnf) {
            dnf = true;
        }
        c += getRealTime(time);
    });

    return (!dnf) ? c / times.length : NaN;
};

/**
 * Get the formatted time of the provided solve.
 * @param solve The solve to get the formatted time of
 * @returns String with the formatted time.
 */
const getFormattedTime = (solve: Solve) => {
    return getFormattedTimeFromMS(getRealTime(solve)) + ((solve.plusTwo > 0) ? "+" : "");
};

/**
 * Gets the previous X amount of solves
 * @param amount The amount of solves to get
 * @param solve The solve to use as the index
 * @param solveList The list of solves to search through
 * @returns The previous X amount of solves
 */
const getPreviousXSolves = (amount: number, solve: Solve, solveList: Solve[]) => {
    // Get a list of solves in the same category.
    const onlySameCat: Solve[] = solveList.sort((a, b) => (a.date > b.date) ? 1 : -1).filter(s => s.category == solve.category);

    return onlySameCat.slice(onlySameCat.indexOf(solve) - (amount - 1), onlySameCat.indexOf(solve) + 1);
};

const getBestSolve = (category: string, solveList: Solve[]): Result => {
    const sameCategory = solveList.filter(solve => solve.category == category && !solve.dnf);
    let lowest: Solve = {
        time: Infinity,
        date: 0,
        scramble: "",
        category: "",
        id: 0,
        dnf: false,
        plusTwo: 0,
        note: "",
    };

    sameCategory.forEach((solve) => {
        if (getRealTime(solve) < lowest.time) {
            lowest = solve;
        }
    });

    if (lowest.time != Infinity) {
        return {
            status: Status.Success,
            result: lowest,
        };
    } else {
        return {
            status: Status.Fail,
        };
    }
};

const getBestAo5 = (category: string, solveList: Solve[]): Result => {
    const sameCategory = solveList.filter(solve => solve.category == category);
    let lowest = Infinity;

    sameCategory.forEach((solve, _index, solveList) => {
        const previous = getPreviousXSolves(5, solve, solveList);

        const ao5 = getAoX(previous, 1);

        if (ao5 < lowest) {
            lowest = ao5;
        }
    });

    if (lowest != Infinity) {
        return {
            status: Status.Success,
            result: lowest,
        };
    } else {
        return {
            status: Status.Fail,
        };
    }
};

/**
 * Gets the number of solves in a list of them with an optional category filter
 * @param solvesList The list of solves
 * @param category Optional category filter
 * @returns The number of solves
 */
const getSolveCount = (solvesList: Solve[], category?: string) => {
    const solves = (category) ? solvesList.filter(solve => solve.category == category) : solvesList;

    return solves.length;
};

const reloadServer = async (updateSolves: ActionDispatch<[action: SolveListAction]>, updateCategories: ActionDispatch<[action: CategoryAction]>) => {
    updateSolves({
        type: "clear",
    });

    updateCategories({
        type: "clear",
    });

    const solvesRes = await getAllSolves();
    const categoriesRes = await getAllCategories();

    if (solvesRes.status == Status.Success && isSolveArray(solvesRes.result)) {
        solvesRes.result.forEach((solve) => {
            updateSolves({
                type: "add",
                data: solve,
            });
        });
    }

    if (categoriesRes.status == Status.Success && isCategoryArray(categoriesRes.result)) {
        categoriesRes.result.forEach((category) => {
            updateCategories({
                type: "add",
                data: category,
            });
        });
    }
};

export const isSetUp = Boolean(await getSetting("setupComplete"));

export const timeInitialState: Time = {
    time: 0,
    date: 0,
    scramble: "",
    category: "",
    puzzle: "333",
};

const { status: categoriesStatus, result: categoriesResult } = await getAllCategories();
export const categoriesInitialState = (categoriesStatus == Status.Success && isCategoryArray(categoriesResult)) ? categoriesResult : [];

const { status: solvesStatus, result: solvesResult } = await getAllSolves();
export const solveListInitialState = (solvesStatus == Status.Success && isSolveArray(solvesResult)) ? solvesResult : [];

const configTimerType = await getSetting("timerType");

export const initialTimerType = (isTimerTypes(configTimerType)) ? configTimerType : "button";

export const TimerType = createContext<timerTypes>(initialTimerType);
export const SetTimerType = createContext<ActionDispatch<[data: timerTypes]>>(() => {
    return;
});

export const TimeData = createContext<Time>(timeInitialState);
export const SetTimeData = createContext<ActionDispatch<[action: TimeAction]>>(() => {
    return;
});

export const CategoryData = createContext<Category[]>(categoriesInitialState);
export const SetCategoryData = createContext<ActionDispatch<[action: CategoryAction]>>(() => {
    return;
});

export const SolveListData = createContext<Solve[]>(solveListInitialState);
export const SetSolveListData = createContext<ActionDispatch<[action: SolveListAction]>>(() => {
    return;
});

const getOs = () => {
    if (typeof window === "undefined") return;
    return platform();
};

export { updateTimeData, getFormattedTimeFromMS, updateCategories, updateSolveList, getAoX, getMean, getFormattedTime, getPreviousXSolves, getBestSolve, getBestAo5, getSolveCount, reloadServer, getOs };
