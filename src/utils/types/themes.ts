export type validThemes = "light" | "dark" | "system";

export const isValidTheme = (check: unknown): check is validThemes => {
    return (
        check == "light"
        || check == "dark"
        || check == "system"
    );
};
