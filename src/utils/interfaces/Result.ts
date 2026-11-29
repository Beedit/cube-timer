/* eslint-disable @typescript-eslint/no-unsafe-member-access */
import { Status, type Status as StatusType } from "../enums/Status";

/**
 * Represents a result of a function
 */
export interface Result {
    /**
     * The status
     */
    status: StatusType
    /**
     * The result of the function
     */
    result?: unknown
}

/**
 *
 * @param check The object to check
 * @returns Boolean of if the object implements Result
 */
// ESlint rule disabled because the point is literally to pass in any object of any type.
// eslint-disable-next-line @typescript-eslint/no-explicit-any
export const isResult = (check: any): check is Result => {
    return (
        check.status in Status
    );
};
