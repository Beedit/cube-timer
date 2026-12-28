export const allTimerTypes = [
    "button",
    // "speedstacks",
    "input",
];

export type timerTypes = typeof allTimerTypes[number];

export const isTimerTypes = (check: unknown): check is timerTypes => {
    return (
        typeof check === "string" && allTimerTypes.includes(check)
    );
};
