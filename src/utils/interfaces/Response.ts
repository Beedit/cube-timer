/* eslint-disable @typescript-eslint/no-unsafe-return */
/* eslint-disable @typescript-eslint/no-unsafe-member-access */

/**
 * Represents a response from the server
 */
export interface Response {
    /**
     * The status
     */
    success: boolean
    /**
     * The response from the server
     */
    result?: unknown
}
/**
 *
 * @param check The object to check
 * @returns Boolean of if the object implements Response
 */
// ESlint rule disabled because the point is literally to pass in any object of any type.
// eslint-disable-next-line @typescript-eslint/no-explicit-any
export const isResponse = (check: any): check is Response => {
    return (
        check?.success
    );
};
