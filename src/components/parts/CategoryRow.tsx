import { Table } from "@heroui/react";
import type { Category } from "../../utils/interfaces/Category";
import { useContext } from "react";
import { getSolveCount } from "../../utils/data";
import { deleteCategory } from "../../utils/api";
import { DeleteButton } from "./buttons/DeleteButton";
import { SetCategoryData } from "../../utils/context/categoryData";
import { SolveListData } from "../../utils/context/solveListData";

const CategoryRow = ({ category }: { category: Category }) => {
    const updateCategory = useContext(SetCategoryData);
    const solveList = useContext(SolveListData);

    const delCatFromClientAndServer = (category: Category) => {
        void deleteCategory(category.categoryName);
        updateCategory({
            type: "remove",
            data: category.categoryName,
        });
    };

    return (
        <Table.Row key={category.categoryName}>
            <Table.Cell>{category.categoryName}</Table.Cell>
            <Table.Cell>{category.puzzleType}</Table.Cell>
            <Table.Cell>{category.scrambleLength}</Table.Cell>
            <Table.Cell>{getSolveCount(solveList, category.categoryName)}</Table.Cell>
            <Table.Cell>
                <DeleteButton deleteFunction={() => delCatFromClientAndServer(category)} variant="icon" />
            </Table.Cell>
        </Table.Row>
    );
};

export default CategoryRow;
