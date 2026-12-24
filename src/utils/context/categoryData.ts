import { createContext, type ActionDispatch } from "react";
import { getAllCategories } from "../api";
import { Status } from "../enums/Status";
import type { CategoryAction } from "../interfaces/actions/CategoryAction";
import { isCategory, isCategoryArray, type Category } from "../interfaces/Category";

const { status: categoriesStatus, result: categoriesResult } = await getAllCategories();

const categoriesInitialState = (categoriesStatus == Status.Success && isCategoryArray(categoriesResult)) ? categoriesResult : [];

const CategoryData = createContext<Category[]>(categoriesInitialState);

const SetCategoryData = createContext<ActionDispatch<[action: CategoryAction]>>(() => {
    return;
});

const updateCategories = (currentState: Category[], action: CategoryAction) => {
    switch (action.type) {
        case "add": {
            if (isCategory(action.data)) {
                return [...currentState, action.data];
            }
            return currentState;
        }
        case "remove":
            return currentState.filter(item => item.categoryName != action.data);
        case "clear":
            return [];
    }
};

export { categoriesInitialState, CategoryData, SetCategoryData, updateCategories };
