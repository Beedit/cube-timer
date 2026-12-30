import confetti from "@hiseb/confetti";
import { createContext, type ActionDispatch } from "react";
import { getAllSolves } from "../api";
import { getBestAo5, getBestSolve } from "../data";
import { Status } from "../enums/Status";
import type { SolveListAction } from "../interfaces/actions/SolveListAction";
import { isSolveArray, type Solve, isSolve } from "../interfaces/Solve";

const { status: solvesStatus, result: solvesResult } = await getAllSolves();

const solveListInitialState = (solvesStatus == Status.Success && isSolveArray(solvesResult)) ? solvesResult : [];

const SolveListData = createContext<Solve[]>(solveListInitialState);

const SetSolveListData = createContext<ActionDispatch<[action: SolveListAction]>>(() => {
    return;
});

const updateSolveList = (currentState: Solve[], action: SolveListAction) => {
    switch (action.type) {
        case "add": {
            if (isSolve(action.data)) {
                // Check if it is the fastest solve
                const sol = getBestSolve(action.data.category, currentState);
                if (sol.status == Status.Success && isSolve(sol.result) && sol.result.time > action.data.time && !action.noConfetti) {
                    const bestAo5 = getBestAo5(action.data.category, currentState);
                    if (bestAo5.status == Status.Success && bestAo5.result && bestAo5.result > getBestAo5(action.data.category, [...currentState, action.data])) {
                        confetti({ size: 3, velocity: 500, fade: true, count: 500, color: ["b62afc"] });
                    }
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

export { solveListInitialState, SolveListData, SetSolveListData, updateSolveList };
