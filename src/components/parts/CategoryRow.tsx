import { Button, Table } from "@heroui/react";
import type { Category } from "../../utils/interfaces/Category";
import { BinIcon } from "./icons/icons";
import { useContext } from "react";
import { getSolveCount, SetCategoryData, SolveListData } from "../../utils/data";
import { deleteCategory } from "../../utils/api";

const CategoryRow = ({ category }: { category: Category }) => {
    const updateCategory = useContext(SetCategoryData);
    const solveList = useContext(SolveListData);

    const onPress = (category: Category) => {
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
                <Button variant="danger" onPress={() => onPress(category)}>
                    <BinIcon />
                </Button>
            </Table.Cell>
        </Table.Row>
    );
};

export default CategoryRow;
