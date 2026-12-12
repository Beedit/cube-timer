import { Button, useOverlayState } from "@heroui/react";
import { TopRankingIcon } from "../icons/icons";
import { SolveMenu } from "../../menus/SolveMenu";
import type { Solve } from "../../../utils/interfaces/Solve";
import { getFormattedTime } from "../../../utils/data";

export const BestSolveButton = ({ solve }: { solve?: Solve }) => {
    const aboutModalState = useOverlayState();

    return (solve)
        ? (
            <>
                <Button
                    onPress={() => {
                        aboutModalState.setOpen(true);
                    }}
                    fullWidth
                >
                    <TopRankingIcon />
                    {getFormattedTime(solve)}
                </Button>
                <SolveMenu modalState={aboutModalState} solve={solve} />
            </>

        )
        : (
            <Button fullWidth>
                No Solves
            </Button>
        );
};
