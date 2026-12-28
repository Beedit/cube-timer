import { TextField, Label, Input, FieldError } from "@heroui/react";
import { checkCompatability } from "../../utils/api";
import { Status } from "../../utils/enums/Status";
import { useContext, type Dispatch, type SetStateAction } from "react";
import { updateSetting } from "../../utils/config";
import { reloadServer } from "../../utils/data";
import { SetCategoryData } from "../../utils/context/categoryData";
import { SetSolveListData } from "../../utils/context/solveListData";

export const ServerURLInput = ({ serverContent, setServerContent, setServerChanged, isServerValid, setIsServerValid }: { serverContent: string, setServerContent: Dispatch<SetStateAction<string>>, setServerChanged: Dispatch<SetStateAction<boolean>>, isServerValid: boolean, setIsServerValid: Dispatch<SetStateAction<boolean>> }) => {
    const setCategoryData = useContext(SetCategoryData);
    const setSolveListData = useContext(SetSolveListData);

    return (
        <TextField
            isRequired
            isInvalid={!isServerValid}
        >
            <Label>Server URL</Label>
            <Input
                value={serverContent}
                variant="secondary"
                onChange={(e) => {
                    setIsServerValid(false);
                    setServerContent(e.target.value);
                    setServerChanged(true);

                    const f = async () => {
                        const compat = await checkCompatability(e.target.value);

                        if (compat.status == Status.Success) {
                            await updateSetting("server", e.target.value);
                            await reloadServer(setSolveListData, setCategoryData);
                            return true;
                        }

                        return false;
                    };

                    f().then((status) => {
                        setIsServerValid(status);
                    }).catch(() => {
                        setIsServerValid(false);
                    });
                }}
            />
            <FieldError>
                Incompatible Server
            </FieldError>
        </TextField>
    );
};
