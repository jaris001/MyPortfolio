import {clsx} from "clsx"
import { twMerge } from "tailwind-merge"

export const cn =   (...cls) => {
    return twMerge(clsx(cls))
};