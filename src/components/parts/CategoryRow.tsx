import { Table } from "@heroui/react";
import type { Category } from "../../utils/interfaces/Category";
import { useContext } from "react";
import { getSolveCount, removeCategory } from "../../utils/data";
import { DeleteButton } from "./buttons/DeleteButton";
import { SetCategoryData } from "../../utils/context/categoryData";
import { SolveListData } from "../../utils/context/solveListData";
import { TimeData } from "../../utils/context/timeData";

const CategoryRow = ({ category }: { category: Category }) => {
    const updateCategory = useContext(SetCategoryData);
    const solveList = useContext(SolveListData);
    const currentTimeData = useContext(TimeData);

    const delCatFromClientAndServer = (category: Category) => {
        void removeCategory(category.categoryName, currentTimeData.category, updateCategory);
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
