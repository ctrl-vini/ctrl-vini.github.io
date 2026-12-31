import { EMAIL } from "../constants";

export const copyEmail = async () => {
  try {
    await navigator.clipboard.writeText(EMAIL);
    return true;
  } catch {
    return false;
  }
};
