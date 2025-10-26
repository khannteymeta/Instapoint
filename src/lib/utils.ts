import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";
import dayjs from "dayjs";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

// eslint-disable-next-line @typescript-eslint/no-explicit-any
export const isEqual = (a: any, b: any): boolean => {
    if (a === b) {
        return true;
    }

    if (
        (a === undefined || b === undefined || a === null || b === null) &&
        (a || b)
    ) {
        return false
    }

    const firstType = a?.constructor.name;
    const secondType = b?.constructor.name;

    if (firstType !== secondType) {
        return false;
    }

    if (firstType === 'Array') {
        if (a.length !== b.length) {
            return false;
        }

        let equal = true;
        for (let i = 0; i < a.length; i++) {
            if (!isEqual(a[i], b[i])) {
                equal = false;
                break;
            }
        }

        return equal;
    }

    if (firstType === 'Object') {
        let equal = true;
        const fKeys = Object.keys(a);
        const sKeys = Object.keys(b);

        if (fKeys.length !== sKeys.length) {
            return false;
        }

        for (let i = 0; i < fKeys.length; i++) {
            if (a[fKeys[i]] && b[fKeys[i]]) {
                if (a[fKeys[i]] === b[fKeys[i]]) {
                    continue;
                }

                if (a[fKeys[i]] && (a[fKeys[i]].constructor.name === 'Array'
                    || a[fKeys[i]].constructor.name === 'Object')) {
                    equal = isEqual(a[fKeys[i]], b[fKeys[i]]);
                    if (!equal) {
                        break;
                    }
                } else if (a[fKeys[i]] !== b[fKeys[i]]) {
                    equal = false;
                    break;
                }
            } else if ((a[fKeys[i]] && !b[fKeys[i]]) || (!a[fKeys[i]] && b[fKeys[i]])) {
                equal = false;
                break;
            }
        }

        return equal;
    }

    return a === b;
}

// Convert a date to a string in the format of "Dec 21, 2023 12:00 PM"
export const formatDateTimeToISO = (
  date: Date | string | undefined | number,
  with_time: boolean = true
): string => {
  if (!date) return "";

  let d = date;
  if (typeof date === "string") {
    d = new Date(date);
  } else if (typeof date === "number") {
    d = new Date(date);
  } else if (typeof date === "undefined") {
    d = new Date();
  }

  // return (
  //     new Intl.DateTimeFormat('en-US', {
  //         month: 'short',
  //         day: 'numeric',
  //         year: 'numeric',
  //         hour: 'numeric',
  //         minute: 'numeric',
  //     })
  //         // @ts-ignore
  //         .format(d)
  // )

  // Use dayjs to format the date
  return dayjs(d).format(`MMM DD, YYYY ${with_time ? "hh:mm A" : ""}`);
};

export function isHTMLString(str: string): boolean {
  const parser = new DOMParser();
  const doc = parser.parseFromString(str, "text/html");

  // Check if the string actually contains HTML elements
  return Array.from(doc.body.childNodes).some((node) => node.nodeType === 1); // Node.ELEMENT_NODE
}

export function tryParseJson<T>(jsonString: string): T | null {
  try {
    return JSON.parse(jsonString) as T;
  } catch (error) {
    console.error("Failed to parse JSON:", error);
    return null;
  }
}

export const refetchDataTable = () => {
  document.getElementById("refresh-data-table")?.click();
};

export function randomString(length: number) {
    const chars =
        '0123456789abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ'
    let result = ''
    for (let i = length; i > 0; --i)
        result += chars[Math.floor(Math.random() * chars.length)]
    return result
}