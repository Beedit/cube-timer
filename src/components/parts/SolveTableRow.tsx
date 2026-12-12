"use client";
import { Button, Table, Tooltip, useOverlayState } from "@heroui/react";
import { SolveMenu } from "../menus/SolveMenu";
import { type Solve } from "../../utils/interfaces/Solve";
import { EditIcon } from "./icons/icons";
import { getFormattedTime } from "../../utils/data";

export default function SolveTableRow({ solve, number, ao5 }: { solve: Solve, number: number, ao5: string }) {
    const modalState = useOverlayState();
    return (
        <Table.Row>
            <Table.Cell>{number}</Table.Cell>
            <Table.Cell className={solve.dnf ? "line-through" : ""}>{getFormattedTime(solve)}</Table.Cell>
            <Table.Cell>{ao5}</Table.Cell>
            <Table.Cell>
                <Tooltip delay={0}>
                    <Tooltip.Trigger className="w-full">
                        <Button
                            onPress={() => {
                                modalState.setOpen(true);
                            }}
                        >
                            <EditIcon />
                        </Button>
                    </Tooltip.Trigger>
                    <Tooltip.Content placement="right">
                        <Tooltip.Arrow />
                        Edit
                    </Tooltip.Content>
                </Tooltip>
                <SolveMenu modalState={modalState} solve={solve} />
            </Table.Cell>
        </Table.Row>
    );
}
