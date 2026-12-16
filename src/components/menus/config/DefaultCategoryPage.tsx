import { Description, TextField } from "@heroui/react";
import { type Dispatch, type SetStateAction } from "react";
import DefaultCategoryDropdown from "../../parts/buttons/DefaultCategoryDropdown";

export const DefaultCategoryPage = ({ setSafeToContinue }: { setSafeToContinue: Dispatch<SetStateAction<boolean>> }) => {
    const postUseFunction = () => {
        setSafeToContinue(true);
    };

    return (
        <TextField>
            <DefaultCategoryDropdown postUseFunction={postUseFunction} />
            <Description>
                Choose a default category!
            </Description>
        </TextField>
    );
};
