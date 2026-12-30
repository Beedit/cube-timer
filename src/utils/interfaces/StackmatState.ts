import type { stackmatState } from "../enums/stackmatStates";

export interface StackmatState {
    time: number
    state: stackmatState
    running: boolean
}
