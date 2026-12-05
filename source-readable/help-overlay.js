import {
  HELP_FIXES as e
} from "./zh-hans-fixes.js";

function _(o, r) {
  const t = {
      ...o,
      ...r === "zh-Hans" ? e : null
    },
    n = o.help_trick_txt_hud_controls;
  if (n)
    for (const c of ["up", "down", "left", "right"]) {
      const l = `help_${c}_txt_hud_controls`;
      t[l] === "Tap:" && (t[l] = n)
    }
  return t
}
export {
  _ as localizeHelp
};
