import type { Icon as PhosphorIcon } from "phosphor-react-native";
import { ArrowSquareOutIcon } from "phosphor-react-native/src/icons/ArrowSquareOut";
import { BookmarkSimpleIcon } from "phosphor-react-native/src/icons/BookmarkSimple";
import { ListIcon } from "phosphor-react-native/src/icons/List";
import { PencilSimpleIcon } from "phosphor-react-native/src/icons/PencilSimple";
import { PlusIcon } from "phosphor-react-native/src/icons/Plus";
import { SignOutIcon } from "phosphor-react-native/src/icons/SignOut";
import { SquaresFourIcon } from "phosphor-react-native/src/icons/SquaresFour";
import { TrashIcon } from "phosphor-react-native/src/icons/Trash";
import { WarningIcon } from "phosphor-react-native/src/icons/Warning";
import { XIcon } from "phosphor-react-native/src/icons/X";
import { useNativeTheme } from "../native-theme";
import type { IconName, IconProps } from "./icon.types";

export type { IconName, IconProps } from "./icon.types";

const icons: Record<IconName, PhosphorIcon> = {
  "arrow-square-out": ArrowSquareOutIcon,
  bookmark: BookmarkSimpleIcon,
  grid: SquaresFourIcon,
  list: ListIcon,
  pencil: PencilSimpleIcon,
  plus: PlusIcon,
  "sign-out": SignOutIcon,
  trash: TrashIcon,
  warning: WarningIcon,
  x: XIcon,
};

export const Icon = ({ color, name, size = 20 }: IconProps) => {
  const theme = useNativeTheme();
  const IconComponent = icons[name];

  return <IconComponent color={color ?? theme.text} size={size} />;
};
