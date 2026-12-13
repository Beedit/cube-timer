import { Link } from "@heroui/react";
import { openUrl } from "@tauri-apps/plugin-opener";
import { LinkIcon } from "./icons/icons";

const TauriLink = ({ url, children }: { url: string, children: React.ReactNode }) => {
    return (
        <Link href={undefined} onPress={() => void openUrl(url)}>
            {children}
            <Link.Icon className="p-3">
                <LinkIcon />
            </Link.Icon>
        </Link>
    );
};

export default TauriLink;
