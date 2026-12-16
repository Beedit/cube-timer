import { TextField, Label, Input, FieldError } from "@heroui/react";
import { checkCompatability } from "../../utils/api";
import { Status } from "../../utils/enums/Status";
import type { Dispatch, SetStateAction } from "react";

export const ServerURLInput = ({ serverContent, setServerContent, setServerChanged, isServerValid, setIsServerValid }: { serverContent: string, setServerContent: Dispatch<SetStateAction<string>>, setServerChanged: Dispatch<SetStateAction<boolean>>, isServerValid: boolean, setIsServerValid: Dispatch<SetStateAction<boolean>> }) => {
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
