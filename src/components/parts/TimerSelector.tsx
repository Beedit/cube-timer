"use client";
import { Button, Dropdown, Header, Label } from "@heroui/react";
import { useCallback, useContext, useEffect, useState, type ReactNode } from "react";
import { allTimerTypes, isTimerTypes } from "../../utils/types/timerTypes";
import { updateSetting } from "../../utils/config";
import { ArrowIcon } from "./icons/icons";
import { SetTimerType } from "../../utils/context/timerTypeData";

export function TimerSelector() {
    const [children, setChildren] = useState<ReactNode[]>();
    const setTimerType = useContext(SetTimerType);

    const onItemClick = useCallback((timerType: string) => {
        if (isTimerTypes(timerType)) setTimerType(timerType);
        void updateSetting("timerType", timerType);
    }, [setTimerType]);

    useEffect(() => {
        const f = () => {
            const children: ReactNode[] = [];
            allTimerTypes.forEach((type) => {
                children.push(
                    <Dropdown.Item key={type} onAction={() => onItemClick(type)}>
                        <Label>
                            {`${type.charAt(0).toUpperCase()}${type.slice(1)}`}
                        </Label>
                    </Dropdown.Item>,
                );
            });
            setChildren(children);
        };

        f();
    }, [onItemClick]);

    return (
        <>
            <Dropdown>
                <Button>
                    Select
                    <ArrowIcon />
                </Button>
                <Dropdown.Popover>
                    <Dropdown.Menu>
                        <Dropdown.Section>
                            <Header>Timer Type</Header>
                            {children}
                        </Dropdown.Section>
                    </Dropdown.Menu>
                </Dropdown.Popover>
            </Dropdown>
        </>
    );
}
