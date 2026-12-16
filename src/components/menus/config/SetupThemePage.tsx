import { Description, TextField } from "@heroui/react";
import { useEffect, type Dispatch, type SetStateAction } from "react";
import { ThemeSelector } from "../../parts/ThemeSelector";

export const SetupThemePage = ({ setSafeToContinue }: { setSafeToContinue: Dispatch<SetStateAction<boolean>> }) => {
    useEffect(() => {
        setSafeToContinue(true);
    }, [setSafeToContinue]);
    return (
        <TextField>
            <ThemeSelector />
            <Description>
                Choose a theme!
            </Description>
        </TextField>
    );
};
