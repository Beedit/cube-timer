"use client";
import { useContext, useEffect, useState, type ReactNode } from "react";
import GlassBox from "./parts/GlassBox";
import SolveTableRow from "./parts/SolveTableRow";
import { formatTimer, getAoX, getPreviousXSolves, SolveListData, TimeData } from "../utils/data";
import { EmptyState, Table } from "@heroui/react";
import { ThreeCubeIcon } from "./parts/icons/icons";

export default function Solves({ hideGlass }: { hideGlass?: boolean }) {
    const [children, setChildren] = useState<ReactNode[]>();
    const solveList = useContext(SolveListData);
    const currentTime = useContext(TimeData);

    useEffect(() => {
        const f = () => {
            const timesList: ReactNode[] = [];

            let c = 1;
            solveList.forEach((solve, _index, solveList) => {
                if (solve.category == currentTime.category) {
                    const prev5 = getPreviousXSolves(5, solve, solveList);

                    timesList.push(<SolveTableRow solve={solve} key={solve.id} number={c} ao5={(prev5.length >= 5) ? formatTimer(getAoX(prev5, 1)) : ""} />);
                    c++;
                }
            });

            setChildren(timesList.reverse());
        };

        f();
    }, [currentTime.category, solveList]);

    const elements = (
        <div className="grid grid-cols-1 gap-2 justify-items-center h-min-[0.5vh]">
            <Table>
                <Table.ScrollContainer>
                    <Table.Content aria-label="Solves">
                        <Table.Header>
                            <Table.Column isRowHeader={true}>Number</Table.Column>
                            <Table.Column>Time</Table.Column>
                            <Table.Column>Running Ao5</Table.Column>
                            <Table.Column></Table.Column>
                        </Table.Header>
                        <Table.Body renderEmptyState={() => (
                            <EmptyState className="flex h-full w-full flex-col items-center justify-center gap-4 text-center">
                                <ThreeCubeIcon size="3x" />
                                <span className="text-sm text-muted">No solves found</span>
                                <span className="text-sm text-muted">Get solving!</span>
                            </EmptyState>
                        )}
                        >
                            {children}
                        </Table.Body>
                    </Table.Content>
                </Table.ScrollContainer>
            </Table>
        </div>
    );

    return (hideGlass)
        ? (elements)
        : (
            <GlassBox>
                {elements}
            </GlassBox>
        );
}
