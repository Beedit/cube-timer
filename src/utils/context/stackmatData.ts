import { createContext, type ActionDispatch } from "react";
import { stackmatState } from "../enums/stackmatStates";
import type { StackmatState } from "../interfaces/StackmatState";
import type { StackmatAction } from "../interfaces/actions/StackmatAction";

const initialStackmatData = {
    time: 0,
    state: stackmatState.init,
    running: false,
} as StackmatState;

const StackmatState = createContext<StackmatState>(initialStackmatData);

const SetStackmatState = createContext<ActionDispatch<[action: StackmatAction]>>(() => {
    return;
});

const updateStackmatState = (currentState: StackmatState, action: StackmatAction) => {
    return { ...currentState, ...action.data };
};

export { initialStackmatData, SetStackmatState, updateStackmatState };
