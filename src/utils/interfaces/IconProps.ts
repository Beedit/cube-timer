import type { SizeProp } from "@fortawesome/fontawesome-svg-core";
import type { FontAwesomeIconProps } from "@fortawesome/react-fontawesome";

export interface IconProps extends Partial<FontAwesomeIconProps> {
    isText?: boolean
    size?: SizeProp
    disableAnimation?: boolean
}
