import { Drawer, Button } from "@heroui/react";
import { SettingsBoxButtons } from "./buttons/SettingsBoxButtons";
import { BarsIcon } from "./icons/icons";

const MobileDrawer = () => {
    return (
        <Drawer>
            <Button>
                Menu
                <BarsIcon />
            </Button>
            <Drawer.Backdrop>
                <Drawer.Content>
                    <Drawer.Dialog>
                        <Drawer.Handle />
                        <Drawer.CloseTrigger />
                        <Drawer.Header>
                            <Drawer.Heading>
                                Piptime
                            </Drawer.Heading>
                        </Drawer.Header>
                        <Drawer.Body>
                            <SettingsBoxButtons mobile />
                        </Drawer.Body>
                        <Drawer.Footer />
                    </Drawer.Dialog>
                </Drawer.Content>
            </Drawer.Backdrop>
        </Drawer>
    );
};

export default MobileDrawer;
