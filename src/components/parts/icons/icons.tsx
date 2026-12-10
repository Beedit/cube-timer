import { FontAwesomeIcon, type AnimationProps } from "@fortawesome/react-fontawesome";
import { faHeart, faCogs, faArrowUpRightFromSquare, faOtter, faTableCells, faAngleRight, faBars, faTrashCan, faPencil, faBan } from "@fortawesome/free-solid-svg-icons";
import type { IconDefinition } from "@fortawesome/fontawesome-svg-core";
import type { IconProps } from "../../../utils/interfaces/IconProps";

const iconClasses = "px-1";
const iconStyle = {
    "color": "#ffb9e7",
    "--fa-primary-color": "#ffb9e7",
    "--fa-primary-opacity": "1",
    "--fa-secondary-color": "#ffe6f7",
    "--fa-secondary-opacity": "1",
};

const Icon = ({ icon, props, animation }: { icon: IconDefinition, props: IconProps, animation?: AnimationProps }) => {
    return (
        <FontAwesomeIcon
            icon={icon}
            className={iconClasses}
            style={(props.isText) ? {} : iconStyle}
            size={props.size}
            {...(props.disableAnimation ? {} : animation)}
            {...props}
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
    return <Icon icon={faOtter} props={props} animation={{ bounce: true }} />;
};

const ThreeCubeIcon = (props: IconProps) => {
    return <Icon icon={faTableCells} props={props} animation={{ spinSnap4: true }} />;
};

const ArrowIcon = (props: IconProps) => {
    return <Icon icon={faAngleRight} props={{ ...props, isText: true }} />;
};

const BarsIcon = (props: IconProps) => {
    return <Icon icon={faBars} props={{ ...props, isText: true }} />;
};

const BinIcon = (props: IconProps) => {
    return <Icon icon={faTrashCan} props={{ ...props, isText: true }} />;
};

const EditIcon = (props: IconProps) => {
    return <Icon icon={faPencil} props={{ ...props, isText: true }} />;
};

const NoIcon = (props: IconProps) => {
    return <Icon icon={faBan} props={{ ...props, isText: true }} />;
};
export { HeartIcon, CogIcon, LinkIcon, OtterIcon, ThreeCubeIcon, ArrowIcon, BarsIcon, BinIcon, EditIcon, NoIcon };
