import { Button, Tooltip, useOverlayState } from "@heroui/react";
import { TopRankingIcon } from "../icons/icons";
import { SolveMenu } from "../../menus/SolveMenu";
import type { Solve } from "../../../utils/interfaces/Solve";
import { getFormattedTime } from "../../../utils/data";

export const BestSolveButton = ({ solve }: { solve?: Solve }) => {
    const aboutModalState = useOverlayState();

    return (solve)
        ? (
            <>
                <Tooltip delay={0}>
                    <Tooltip.Trigger className="w-full">
                        <Button
                            onPress={() => {
                                aboutModalState.setOpen(true);
                            }}
                            fullWidth
                        >
                            <TopRankingIcon />
                            {getFormattedTime(solve)}
                        </Button>
                    </Tooltip.Trigger>
                    <Tooltip.Content placement="bottom">
                        <Tooltip.Arrow />
                        View
                    </Tooltip.Content>
                </Tooltip>
                <SolveMenu modalState={aboutModalState} solve={solve} />
            </>

        )
        : (
            <Button fullWidth>
                No Solves
            </Button>
        );
};
