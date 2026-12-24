"use client";
import { Button, Dropdown, Header, Label } from "@heroui/react";
import { useCallback, useContext, useEffect, useState, type ReactNode } from "react";
import type { Category } from "../../../utils/interfaces/Category";
import { updateSetting } from "../../../utils/config";
import { ArrowIcon } from "../icons/icons";
import { CategoryData } from "../../../utils/context/categoryData";

export default function DefaultCategoryDropdown({ postUseFunction }: { postUseFunction?: () => void }) {
    const [children, setChildren] = useState<ReactNode[]>();
    const categories = useContext(CategoryData);

    const onItemClick = useCallback((category: Category) => {
        void updateSetting("defaultCategory", category);
        if (postUseFunction) {
            postUseFunction();
        }
    }, [postUseFunction]);

    useEffect(() => {
        const f = () => {
            const nodes: ReactNode[] = [];

            categories.forEach((category: Category) => {
                nodes.push(
                    <Dropdown.Item key={category.categoryName} onAction={() => onItemClick(category)}>
                        <Label>
                            {category.categoryName}
                        </Label>
                    </Dropdown.Item>,
                );
            });

            setChildren(nodes);
        };

        f();
    }, [categories, onItemClick]);

    return (
        <>
            <Dropdown>
                <Button>
                    Select
                    <ArrowIcon />
                </Button>
                <Dropdown.Popover>
                    <Dropdown.Menu>
                        <Dropdown.Section>
                            <Header>Categories</Header>
                            {children}
                        </Dropdown.Section>
                    </Dropdown.Menu>
                </Dropdown.Popover>
            </Dropdown>
        </>
    );
}
