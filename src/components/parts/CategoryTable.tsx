import { Table, TableBody } from "@heroui/react";
import { useContext, useEffect, useState, type ReactNode } from "react";
import CategoryRow from "./CategoryRow";
import { CategoryData } from "../../utils/context/categoryData";

export default function CategoryTable() {
    const [children, setChildren] = useState<ReactNode[]>();
    const categories = useContext(CategoryData);
    useEffect(() => {
        const f = () => {
            const nodes: ReactNode[] = [];

            categories.forEach((category) => {
                nodes.push(<CategoryRow category={category} key={category.categoryName} />);
            });

            setChildren(nodes);
        };

        f();
    }, [categories]);

    return (
        <Table>
            <Table.ScrollContainer>
                <Table.Content aria-label="Categories">
                    <Table.Header>
                        <Table.Column isRowHeader>Categories</Table.Column>
                        <Table.Column>Scramble Type (cstimer)</Table.Column>
                        <Table.Column>Scramble Length</Table.Column>
                        <Table.Column>Number of solves</Table.Column>
                        <Table.Column></Table.Column>
                    </Table.Header>
                    <TableBody>
                        {children}
                    </TableBody>
                </Table.Content>
            </Table.ScrollContainer>
        </Table>
    );
}
