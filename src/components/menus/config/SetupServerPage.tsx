import { Description, TextField } from "@heroui/react";
import { ServerURLInput } from "../../parts/ServerURLInput";
import { useState, type Dispatch, type SetStateAction } from "react";

export const SetupServerPage = ({ safeToContinue, setSafeToContinue }: { safeToContinue: boolean, setSafeToContinue: Dispatch<SetStateAction<boolean>> }) => {
    const [serverContent, setServerContent] = useState("");
    const [, setServerChanged] = useState(false);

    return (
        <TextField>
            <ServerURLInput serverContent={serverContent} setServerContent={setServerContent} setServerChanged={setServerChanged} isServerValid={safeToContinue} setIsServerValid={setSafeToContinue} />
            <Description>
                Needed to store data. None is stored on the client!
            </Description>
        </TextField>
    );
};
