import {
  MENU_FIXES as e
} from "./zh-hans-fixes.js";
const c = {
  "zh-Hans": e
};

function r(n, t) {
  const o = c[t];
  return o ? {
    ...n,
    ...o
  } : n
}
export {
  r as localizeMenu
};
