import type { stackmatState } from "../../enums/stackmatStates";

export interface StackmatAction {
    data: {
        running?: boolean
        time?: number
        state?: stackmatState
    }
}
