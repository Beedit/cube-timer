/**
 * Enum representing the state of a speedstacksTimer
 */
export enum stackmatState {
    init,
    ready,
    running,
    complete,
    lHand,
    rHand,
    bothHands,
    error,
}

/**
 * Convert the string provided to a speedstacksState
 * @param character The provided character
 * @returns A speedstacksState
 */
export const charToType = (character: string) => {
    switch (character) {
        case "I": {
            return stackmatState.init;
        }
        case "A": {
            return stackmatState.ready;
        }
        case " ": {
            return stackmatState.running;
        }
        case "S": {
            return stackmatState.complete;
        }
        case "L": {
            return stackmatState.lHand;
        }
        case "R": {
            return stackmatState.rHand;
        }
        case "C": {
            return stackmatState.bothHands;
        }
        case "E": {
            return stackmatState.error;
        }
        default: {
            return stackmatState.error;
        }
    }
};
