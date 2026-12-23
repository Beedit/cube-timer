const checkSum = (values: number[], checkSum: number): boolean => {
    return (values.reduce((a, b) => a + b) + 64) == checkSum;
};

// const rawToCommand = (data: string) => {};

export { checkSum };
