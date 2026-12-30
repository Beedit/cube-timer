import { FontAwesomeIcon, type AnimationProps } from "@fortawesome/react-fontawesome";
import { faHeart, faCogs, faArrowUpRightFromSquare, faOtter, faTableCells, faAngleRight, faBars, faTrashCan, faPencil, faBan, faStopwatch, faRankingStar, faRotate } from "@fortawesome/free-solid-svg-icons";
import type { IconDefinition } from "@fortawesome/fontawesome-svg-core";
import type { IconProps } from "../../../utils/interfaces/IconProps";

const iconClasses = "px-1";
const iconColourSchemeStyle = {
    "color": "#ffb9e7",
    "--fa-primary-color": "#ffb9e7",
    "--fa-primary-opacity": "1",
    "--fa-secondary-color": "#ffe6f7",
    "--fa-secondary-opacity": "1",
};

const Icon = ({ icon, props, animation }: { icon: IconDefinition, props: IconProps, animation?: AnimationProps }) => {
    const {
        isText,
        disableAnimation,
        size,
        ...rest
    } = props;
    return (
        <FontAwesomeIcon
            {...(disableAnimation ? {} : animation)}
            {...rest}
            icon={icon}
            className={iconClasses}
            style={(isText) ? {} : iconColourSchemeStyle}
            size={size}
        />
    );
};

const HeartIcon = (props: IconProps) => {
    return <Icon icon={faHeart} props={props ?? {}} />;
};

const CogIcon = (props: IconProps) => {
    return <Icon icon={faCogs} props={{ ...props }} />;
};

const LinkIcon = (props: IconProps) => {
    return <Icon icon={faArrowUpRightFromSquare} props={props} />;
};

const OtterIcon = (props: IconProps) => {
    return <Icon icon={faOtter} props={props} animation={{ bounce: props.disableAnimation ? false : true }} />;
};

const ThreeCubeIcon = (props: IconProps) => {
    return <Icon icon={faTableCells} props={props} animation={{ spinSnap4: props.disableAnimation ? false : true }} />;
};

const ArrowIcon = (props: IconProps) => {
    return <Icon icon={faAngleRight} props={{ isText: true, ...props }} />;
};

const BarsIcon = (props: IconProps) => {
    return <Icon icon={faBars} props={{ isText: true, ...props }} />;
};

const BinIcon = (props: IconProps) => {
    return <Icon icon={faTrashCan} props={{ isText: true, ...props }} />;
};

const EditIcon = (props: IconProps) => {
    return <Icon icon={faPencil} props={{ isText: true, ...props }} />;
};

const NoIcon = (props: IconProps) => {
    return <Icon icon={faBan} props={{ isText: true, ...props }} />;
};

const StopwatchIcon = (props: IconProps) => {
    return <Icon icon={faStopwatch} props={{ isText: true, ...props }} />;
};

const TopRankingIcon = (props: IconProps) => {
    return <Icon icon={faRankingStar} props={{ isText: true, ...props }} />;
};

const RotateIcon = (props: IconProps) => {
    return <Icon icon={faRotate} props={{ isText: true, ...props }} />;
};

export { HeartIcon,
    CogIcon,
    LinkIcon,
    OtterIcon,
    ThreeCubeIcon,
    ArrowIcon,
    BarsIcon,
    BinIcon,
    EditIcon,
    NoIcon,
    StopwatchIcon,
    TopRankingIcon,
    RotateIcon,
};
