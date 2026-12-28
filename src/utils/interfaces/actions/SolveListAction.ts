import type { Solve } from "../Solve";

export interface SolveListAction {
    type: "add" | "remove" | "editSolve" | "clear"
    data?: Solve | {
        id: number
        data: {
            dnf?: boolean
            plusTwo?: number
            scramble?: string
            note?: string
        }
    }
    noConfetti?: boolean
}
