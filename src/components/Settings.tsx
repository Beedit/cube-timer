"use client";
import GlassBox from "./parts/GlassBox";
import { SettingsBoxButtons } from "./parts/buttons/SettingsBoxButtons";
import { KeybindIcons } from "./parts/icons/KeybindIcons";

export default function Settings() {
    return (
        <GlassBox>
            <div className="grid grid-cols-1 gap-3">
                <KeybindIcons />
                <SettingsBoxButtons />
            </div>
        </GlassBox>
    );
}
