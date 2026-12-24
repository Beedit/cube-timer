"use client";
import { ThemeProvider as NextThemesProvider } from "next-themes";
import { useReducer, useState } from "react";
import { Toast } from "@heroui/react";
import { KeyboardShortcuts } from "../components/providers/KeyboardShortcuts";
import type { timerTypes } from "../utils/types/timerTypes";
import { updateCategories, categoriesInitialState, CategoryData, SetCategoryData } from "../utils/context/categoryData";
import { updateSolveList, solveListInitialState, SolveListData, SetSolveListData } from "../utils/context/solveListData";
import { updateTimeData, TimeData, SetTimeData, timeInitialState } from "../utils/context/timeData";
import { initialTimerType, TimerType, SetTimerType } from "../utils/context/timerTypeData";

export function Providers({ children }: { children: React.ReactNode }) {
    const [currentSolveData, setSolveData] = useReducer(updateTimeData, timeInitialState);
    const [categoryData, setCategoryData] = useReducer(updateCategories, categoriesInitialState);
    const [solveListData, setSolveListData] = useReducer(updateSolveList, solveListInitialState);
    const [timerType, setTimerType] = useState<timerTypes>(initialTimerType);

    return (
        <NextThemesProvider
            attribute="class"
            defaultTheme="system"
            enableSystem
        >
            <Toast.Provider />
            <TimeData value={currentSolveData}>
                <SetTimeData value={setSolveData}>
                    <CategoryData value={categoryData}>
                        <SetCategoryData value={setCategoryData}>
                            <SolveListData value={solveListData}>
                                <SetSolveListData value={setSolveListData}>
                                    <TimerType value={timerType}>
                                        <SetTimerType value={setTimerType}>
                                            <KeyboardShortcuts>
                                                {children}
                                            </KeyboardShortcuts>
                                        </SetTimerType>
                                    </TimerType>
                                </SetSolveListData>
                            </SolveListData>
                        </SetCategoryData>
                    </CategoryData>
                </SetTimeData>
            </TimeData>
        </NextThemesProvider>
    );
}
