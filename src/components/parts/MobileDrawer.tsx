import { Drawer, Button } from "@heroui/react";
import Settings from "../Settings";

const MobileDrawer = () => {
    return (
        <Drawer>
            <Button>Menu</Button>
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
                            <div className="p-3">
                                <Settings hideGlass={true} />
                            </div>
                        </Drawer.Body>
                        <Drawer.Footer />
                    </Drawer.Dialog>
                </Drawer.Content>
            </Drawer.Backdrop>
        </Drawer>
    );
};

export default MobileDrawer;
