import { Input } from "@heroui/react";
import { useRef, useState, type KeyboardEvent } from "react";

export const InputTimer = ({ submitSolve }: { submitSolve: (time: number, plusTwo: boolean) => Promise<void> }) => {
    const [inputContent, setInputContent] = useState("");
    const inputRef = useRef<HTMLInputElement>(null);

    const convertStringToNumber = (input: string) => {
        let final = 0;
        const plusTwo = input.endsWith("+");
        input = input.replace(/\D/g, "");
        if (input.length % 2 != 0) {
            input = "0" + input;
        }

        const components = input.match(/.{1,2}/g)?.reverse();
        console.log(components);
        components?.forEach((value, index) => {
            switch (index) {
                case 0:
                    final += Number(value) * 10;
                    break;
                case 1:
                    final += Number(value) * 1000;
                    break;
                case 2:
                    final += Number(value) * 1000 * 60;

                    break;
                case 3:
                    final += Number(value) * 1000 * 60 * 60;

                    break;
                default:
                    break;
            }
        });

        return { final, plusTwo };
    };

    const handleSubmit = (event: KeyboardEvent<HTMLInputElement>) => {
        if (event.key == "Enter" && inputContent.length > 0) {
            const conv = convertStringToNumber(inputContent);
            void submitSolve(conv.final, conv.plusTwo);
            if (inputRef.current) {
                inputRef.current.value = "";
                setInputContent("");
            }
        }
    };

    return (
        <div className="text-[6vw] font-bold h-full flex items-center justify-center">
            <Input
                aria-label="Timer Input"
                onChange={input => setInputContent(input.target.value)}
                onKeyDown={(e) => {
                    handleSubmit(e);
                }}
                ref={inputRef}
                className="h-[50%] w-[95%] text-center text-[1em]"
            />
        </div>
    );
};
