/**
 * Describes the status in a Result
 */
export enum Status {
    Success,
    Fail,
    NotFound,
}

export const checkStatus = (check: number) => {
    return (
        check in [0, 1, 2]
    );
};
