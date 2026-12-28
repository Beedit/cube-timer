import { isCategory, isCategoryArray } from "./interfaces/Category";
import { type CategoryAction } from "./interfaces/actions/CategoryAction";
import { deleteCategory, deleteSolve, getAllCategories, getAllSolves } from "./api";
import { Status } from "../utils/enums/Status";
import { type ActionDispatch } from "react";
import type { SolveListAction } from "./interfaces/actions/SolveListAction";
import { getRealTime, isSolveArray, type Solve } from "./interfaces/Solve";
import type { Result } from "./interfaces/Result";
import { getSetting } from "./config";
import { platform } from "@tauri-apps/plugin-os";
import { toast } from "@heroui/react";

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

/**
 * Gets a mean of the times provided.
 * @param times A list of times
 * @returns The mean of the times in ms. DNF averages will be returned as NaN
 */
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
    await reloadCategories(updateCategories);
    await reloadSolves(updateSolves);
};

const reloadSolves = async (updateSolves: ActionDispatch<[action: SolveListAction]>) => {
    updateSolves({
        type: "clear",
    });

    const solvesRes = await getAllSolves();

    if (solvesRes.status == Status.Success && isSolveArray(solvesRes.result)) {
        solvesRes.result.forEach((solve) => {
            updateSolves({
                type: "add",
                data: solve,
                noConfetti: true,
            });
        });
    }
};

const reloadCategories = async (updateCategories: ActionDispatch<[action: CategoryAction]>) => {
    updateCategories({
        type: "clear",
    });

    const categoriesRes = await getAllCategories();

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

const getOs = () => {
    if (typeof window === "undefined") return;
    return platform();
};

const removeCategory = async (category: string, currentCategory: string, updateCategory: (arg0: CategoryAction) => void) => {
    const defaultCategory = await getSetting("defaultCategory");
    if (category != currentCategory) {
        if (isCategory(defaultCategory) && category != defaultCategory.categoryName) {
            const res = await deleteCategory(category);
            if (res.status == Status.Success) {
                updateCategory({
                    type: "remove",
                    data: category,
                });
            } else {
                toast("Cannot delete category due to a server error.", { variant: "danger" });
            }
        } else {
            toast("Change your default category before deleting it!", { variant: "warning" });
        }
    } else {
        toast("Cannot delete category you are currently using.", { variant: "warning" });
    }
};

const removeSolve = async (solve: Solve, updateSolves: (arg0: SolveListAction) => void) => {
    const res = await deleteSolve(solve.id);
    if (res.status == Status.Success) {
        toast("Solve deleted", { variant: "success" });
        updateSolves({
            type: "remove",
            data: solve,
        });
    } else {
        toast("Cannot delete solve due to a server error.");
    }
};

export {
    getFormattedTimeFromMS,
    getAoX,
    getMean,
    getFormattedTime,
    getPreviousXSolves,
    getBestSolve,
    getBestAo5,
    getSolveCount,
    reloadServer,
    getOs,
    removeCategory,
    removeSolve,
    reloadCategories,
    reloadSolves,
};
