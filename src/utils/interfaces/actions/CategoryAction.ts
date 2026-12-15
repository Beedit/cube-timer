import type { Category } from "../Category";

export interface CategoryAction {
    type: "add" | "remove" | "clear"
    data?: number | string | Category
}
