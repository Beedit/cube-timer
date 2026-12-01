import { AboutButton } from "./AboutButton";
import CategoryDropdown from "./CategoryDropdown";
import { MobileSolveButton } from "./MobileSolveButton";
import { SettingsButton } from "./SettingsButton";

export const SettingsBoxButtons = ({ mobile }: { mobile?: boolean }) => {
    const mobileLayout = (
        <div className="grid grid-cols-1 gap-2 justify-items-center">
            <CategoryDropdown />
            <SettingsButton />
            <AboutButton />
            <MobileSolveButton />
        </div>
    );

    const desktopLayout = (
        <div className="grid grid-cols-1 gap-2 justify-items-center">
            <CategoryDropdown />
            <SettingsButton />
            <AboutButton />
        </div>
    );

    return (mobile) ? mobileLayout : desktopLayout;
};
