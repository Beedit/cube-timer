import { Kbd, Description, Surface, Label } from "@heroui/react";
import { getOs } from "../../../utils/data";

export const KeybindIcons = () => {
    const platform = getOs();
    const mod = (platform != "macos" && platform != "ios") ? "ctrl" : "command";

    return (
        <Surface className="gap-3 rounded-4xl p-5 w-full grid grid-cols-1" variant="secondary">
            <Label>
                Keyboard Shortcuts
            </Label>
            <ul>
                <div className="flex items-center gap-2">
                    <Kbd>
                        <Kbd.Abbr keyValue={mod} />
                        <Kbd.Content>2</Kbd.Content>
                    </Kbd>
                    <Description> Set previous solve as +2</Description>
                </div>
                <div className="flex items-center gap-2">
                    <Kbd>
                        <Kbd.Abbr keyValue={mod} />
                        <Kbd.Content>D</Kbd.Content>
                    </Kbd>
                    <Description> Set previous solve as DNF</Description>
                </div>
            </ul>
        </Surface>
    );
};
