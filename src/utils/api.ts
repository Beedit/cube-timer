import axios from "axios";
import { getSetting } from "./config";
import { Status } from "./enums/Status";
import data from "../data/data.json";
import { isResponse } from "./interfaces/Response";
import { type Result } from "./interfaces/Result";
import { isVersion } from "./interfaces/VersionInfo";
import * as he from "he";

const getServer = async () => {
    const serverAddress = await getSetting("server");

    if (typeof serverAddress === "string") {
        return serverAddress;
    } else {
        return "";
    }
};

const submit = async (time: number, date: number, category: string, scramble: string): Promise<Result> => {
    return await axios.post(await getServer() + "/solve", {
        time: time,
        date: date,
        category: category,
        scramble: he.decode(scramble),
    }).then((response) => {
        if (isResponse(response.data)) {
            if (response.data.success) {
                return {
                    status: Status.Success,
                    result: Number(response.data.result),
                };
            } else {
                return {
                    status: Status.Fail,
                    result: response.data.result,
                };
            }
        } else {
            throw new Error("Response from server did not match what was expected.");
        }
    }).catch((error: Error) => {
        return {
            status: Status.Fail,
            result: error,
        };
    });
};

const getSolveByID = async (id: string | number): Promise<Result> => {
    return await axios.get(await getServer() + `/solve?id=${id}`).then((response) => {
        if (isResponse(response.data)) {
            if (response.data.success) {
                return {
                    status: Status.Success,
                    result: response.data.result,
                };
            } else {
                return {
                    status: Status.Fail,
                    result: response.data.result,
                };
            }
        } else {
            throw new Error("Response from server did not match what was expected.");
        }
    }).catch((error: Error) => {
        return {
            status: Status.Fail,
            result: error,
        };
    });
};

const setPlusTwo = async (id: number, count: number): Promise<Result> => {
    return await axios.put(await getServer() + "/solve/plusTwo", {
        id: id,
        plusTwo: count,
    }).then((response) => {
        if (isResponse(response.data)) {
            if (response.data.success) {
                return {
                    status: Status.Success,
                };
            } else {
                return {
                    status: Status.Fail,
                    result: response.data.result,
                };
            }
        } else {
            throw new Error("Response from server did not match what was expected.");
        }
    }).catch((error: Error) => {
        return {
            status: Status.Fail,
            result: error,
        };
    });
};

const setDnf = async (id: number, dnf: boolean): Promise<Result> => {
    return await axios.put(await getServer() + "/solve/dnf", {
        id: id,
        isDnf: dnf,
    }).then((response) => {
        if (isResponse(response.data)) {
            if (response.data.success) {
                return {
                    status: Status.Success,
                };
            } else {
                return {
                    status: Status.Fail,
                    result: response.data.result,
                };
            }
        } else {
            throw new Error("Response from server did not match what was expected.");
        }
    }).catch((error: Error) => {
        return {
            status: Status.Fail,
            result: error,
        };
    });
};

const setNote = async (id: number, note: string): Promise<Result> => {
    return await axios.put(await getServer() + "/solve/note", {
        id: id,
        note: he.decode(note),
    }).then((response) => {
        if (isResponse(response.data)) {
            if (response.data.success) {
                return {
                    status: Status.Success,
                };
            } else {
                return {
                    status: Status.Fail,
                    result: response.data.result,
                };
            }
        } else {
            throw new Error("Response from server did not match what was expected.");
        }
    }).catch((error: Error) => {
        return {
            status: Status.Fail,
            result: error,
        };
    });
};

const setScramble = async (id: number, scramble: string): Promise<Result> => {
    return await axios.put(await getServer() + "/solve/scramble", {
        id: id,
        scramble: he.decode(scramble),
    }).then((response) => {
        if (isResponse(response.data)) {
            if (response.data.success) {
                return {
                    status: Status.Success,
                };
            } else {
                return {
                    status: Status.Fail,
                    result: response.data.result,
                };
            }
        } else {
            throw new Error("Response from server did not match what was expected.");
        }
    }).catch((error: Error) => {
        return {
            status: Status.Fail,
            result: error,
        };
    });
};

const deleteSolve = async (id: number): Promise<Result> => {
    return await axios.delete(await getServer() + "/solve", {
        data: {
            id: id,
        },
    }).then((response) => {
        if (isResponse(response.data)) {
            if (response.data.success) {
                return {
                    status: Status.Success,
                };
            } else {
                return {
                    status: Status.Fail,
                    result: response.data.result,
                };
            }
        } else {
            throw new Error("Response from server did not match what was expected.");
        }
    }).catch((error: Error) => {
        return {
            status: Status.Fail,
            result: error,
        };
    });
};

const deleteCategory = async (category: string): Promise<Result> => {
    return await axios.delete(await getServer() + "/category", {
        data: {
            category: category,
        },
    }).then((response) => {
        if (isResponse(response.data)) {
            if (response.data.success) {
                return {
                    status: Status.Success,
                };
            } else {
                return {
                    status: Status.Fail,
                    result: response.data.result,
                };
            }
        } else {
            throw new Error("Response from server did not match what was expected.");
        }
    }).catch((error: Error) => {
        return {
            status: Status.Fail,
            result: error,
        };
    });
};

const getAllSolves = async (): Promise<Result> => {
    return await axios.get(await getServer() + "/solve/all").then((response) => {
        if (isResponse(response.data)) {
            if (response.data.success) {
                return {
                    status: Status.Success,
                    result: response.data.result,
                };
            }
            return {
                status: Status.Fail,
                result: response.data.result,
            };
        } else {
            throw new Error("Response from server did not match what was expected.");
        }
    }).catch((error: Error) => {
        return {
            status: Status.Fail,
            result: error,
        };
    });
};

const getAllCategories = async (): Promise<Result> => {
    return await axios.get(await getServer() + "/category/all").then((response) => {
        if (isResponse(response.data)) {
            return {
                status: Status.Success,
                result: response.data.result,
            };
        }
        return {
            status: Status.Fail,
        };
    }).catch((error: Error) => {
        return {
            status: Status.Fail,
            result: error,
        };
    });
};

const checkCompatability = async (serverUrl?: string): Promise<Result> => {
    return await axios.get((serverUrl ?? await getServer()) + "/version").then((response) => {
        if (
            isResponse(response.data)
            && response.data.success
            && isVersion(response.data.result)
            && response.data.result.name == data.apiName
            && data.versions.includes(response.data.result.version,
            )
        ) {
            return {
                status: Status.Success,
            };
        } else {
            return {
                status: Status.Fail,
            };
        }
    }).catch((error: Error) => {
        return {
            status: Status.Fail,
            result: error,
        };
    });
};

const newCategory = async (category: string, puzzle: string, scrambleLength: number): Promise<Result> => {
    return await axios.post(await getServer() + "/category", {
        category,
        puzzle,
        scrambleLength,
    }).then((response) => {
        if (isResponse(response.data)) {
            if (response.data.success) {
                return {
                    status: Status.Success,
                    result: response.data.result,
                };
            } else {
                return {
                    status: Status.Fail,
                    result: response.data.result,
                };
            }
        } else {
            throw new Error("Response from server did not match what was expected.");
        }
    }).catch((error: Error) => {
        return {
            status: Status.Fail,
            result: error,
        };
    });
};

export { submit, setPlusTwo, setDnf, setNote, setScramble, deleteSolve, getAllSolves, getAllCategories, deleteCategory, getSolveByID, checkCompatability, newCategory };
