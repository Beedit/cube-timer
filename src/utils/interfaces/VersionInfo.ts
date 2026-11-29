/* eslint-disable @typescript-eslint/no-unsafe-member-access */
/* eslint-disable @typescript-eslint/no-unsafe-return */
export interface VersionInfo {
    name: string
    version: string
}

/**
 *
 * @param check The object to check
 * @returns Boolean of if the object implements VersionInfo
 */
// ESlint rule disabled because the point is literally to pass in any object of any type.
// eslint-disable-next-line @typescript-eslint/no-explicit-any
export const isVersion = (check: any): check is VersionInfo => {
    return (
        check
        && typeof check.name === "string"
        && typeof check.version === "string"
    );
};
