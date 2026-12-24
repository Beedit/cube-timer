/**
 * Enum representing the state of a speedstacksTimer
 */
export enum speedstacksState {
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
            return speedstacksState.init;
        }
        case "A": {
            return speedstacksState.ready;
        }
        case " ": {
            return speedstacksState.running;
        }
        case "S": {
            return speedstacksState.complete;
        }
        case "L": {
            return speedstacksState.lHand;
        }
        case "R": {
            return speedstacksState.rHand;
        }
        case "C": {
            return speedstacksState.bothHands;
        }
        case "E": {
            return speedstacksState.error;
        }
        default: {
            return speedstacksState.error;
        }
    }
};
