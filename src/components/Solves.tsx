"use client";
import { useContext, useEffect, useState, type ReactNode } from "react";
import GlassBox from "./parts/GlassBox";
import SolveTableRow from "./parts/SolveTableRow";
import { getFormattedTimeFromMS, getAoX, getBestSolve, getPreviousXSolves, getBestAo5 } from "../utils/data";
import { Button, EmptyState, Surface, Table } from "@heroui/react";
import { StopwatchIcon, ThreeCubeIcon } from "./parts/icons/icons";
import { Status } from "../utils/enums/Status";
import { isSolve } from "../utils/interfaces/Solve";
import { BestSolveButton } from "./parts/buttons/BestSolveButton";
import { SolveListData } from "../utils/context/solveListData";
import { TimeData } from "../utils/context/timeData";

export default function Solves({ hideGlass }: { hideGlass?: boolean }) {
    const [children, setChildren] = useState<ReactNode[]>();
    const [bestSolve, setBestSolve] = useState<ReactNode>(<BestSolveButton />);
    const solveList = useContext(SolveListData);
    const currentTime = useContext(TimeData);

    useEffect(() => {
        const f = () => {
            const timesList: ReactNode[] = [];

            let c = 1;
            solveList.forEach((solve, _index, solveList) => {
                if (solve.category == currentTime.category) {
                    const prev5 = getPreviousXSolves(5, solve, solveList);

                    timesList.push(<SolveTableRow solve={solve} key={solve.id} number={c} ao5={(prev5.length >= 5) ? getFormattedTimeFromMS(getAoX(prev5, 1)) : ""} />);
                    c++;
                }
            });

            setChildren(timesList.reverse());
        };

        f();
    }, [currentTime.category, solveList]);

    useEffect(() => {
        const f = () => {
            const best = getBestSolve(currentTime.category, solveList);

            if (best.status == Status.Success && isSolve(best.result)) {
                setBestSolve(<BestSolveButton solve={best.result} />);
            } else {
                setBestSolve(<BestSolveButton />);
            }
        };

        f();
    }, [currentTime.category, solveList]);

    const best = getBestAo5(currentTime.category, solveList);

    const elements = (
        <div className="grid grid-cols-1 gap-2 justify-items-center text-center">
            <Surface className="gap-3 rounded-3xl p-6 w-full" variant="tertiary">
                <div className="grid grid-cols-2 gap-3">
                    <div className="flex flex-col content-center">
                        <h3 className="text-base justify-center font-semibold text-foreground">Best Solve</h3>
                        <div className="text-sm text-muted justify-center ">
                            {bestSolve}
                        </div>
                    </div>
                    <div className="flex flex-col content-center">
                        <h3 className="text-base font-semibold text-foreground">Best Ao5</h3>
                        <p className="text-sm text-muted">
                            <Button fullWidth>
                                <StopwatchIcon />
                                {(best.status == Status.Success && typeof best.result === "number") ? getFormattedTimeFromMS(best.result) : "No Ao5 Found"}
                            </Button>
                        </p>
                    </div>
                </div>
            </Surface>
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
