import {
  lang as d,
  onLangChange as p
} from "./words.js";
import {
  register as y,
  load as m,
  dictOf as v,
  aliases as w,
  code as f
} from "./i18n.js";
const g = new Set(["ru", "en"]);
y("web", e => g.has(e) ? {} : fetch(`art/ui/web.${e}.json`, {
  priority: "high",
  signal: AbortSignal.timeout(4e3)
}).then(r => {
  if (!r.ok) throw new Error(`Dictionary ${e}: HTTP ${r.status}`);
  return r.json()
}));
const k = {
  "full.title": {
    ru: "\u041E\u0422\u041A\u0420\u041E\u0419\u0422\u0415 \u0412\u0421\u0401",
    en: "UNLOCK EVERYTHING"
  },
  "full.included": {
    ru: "2 \u0413\u0415\u0420\u041E\u042F \u0412 \u041F\u041E\u0414\u0410\u0420\u041E\u041A",
    en: "2 HEROES AS A GIFT"
  },
  "full.includedIn": {
    ru: "\u0412\u0425\u041E\u0414\u0418\u0422 \u0412 FULL",
    en: "INCLUDED IN FULL"
  },
  "full.shadow": {
    ru: "\u0422\u0415\u041D\u042C",
    en: "SHADOW"
  },
  "full.ads": {
    ru: "\u0411\u0415\u0417 \u0420\u0415\u041A\u041B\u0410\u041C\u042B",
    en: "NO ADS"
  },
  "full.coins": {
    ru: "\u0412\u0421\u0415 \u041C\u041E\u041D\u0415\u0422\u042B \xD72",
    en: "ALL COINS \xD72"
  },
  "full.shocker": {
    ru: "\u0411\u0415\u0421\u041F\u041B\u0410\u0422\u041D\u042B\u0419 \u0428\u041E\u041A\u0415\u0420",
    en: "FREE SHOCKER"
  },
  "full.skip": {
    ru: "\u0411\u0415\u0421\u041F\u041B\u0410\u0422\u041D\u042B\u0419 \u041F\u0420\u041E\u041F\u0423\u0421\u041A \u0423\u0420\u041E\u0412\u041D\u0415\u0419",
    en: "FREE LEVEL SKIPS"
  },
  "full.trails": {
    ru: "2 \u0422\u0420\u0415\u0419\u041B\u0410 \u0411\u0415\u0413\u041B\u0415\u0426\u0410 \u0412 \u041F\u041E\u0414\u0410\u0420\u041E\u041A",
    en: "2 RUNNER TRAILS AS A GIFT"
  },
  "full.trailsHint": {
    ru: "\u041F\u043E\u043B\u0443\u0447\u0438\u0442\u0435 \u0431\u0435\u0441\u043F\u043B\u0430\u0442\u043D\u043E \u0432 \u043F\u043E\u043B\u043D\u043E\u0439 \u0432\u0435\u0440\u0441\u0438\u0438.",
    en: "Get it free with the full version."
  },
  "full.unlock": {
    ru: "\u0420\u0410\u0417\u0411\u041B\u041E\u041A\u0418\u0420\u041E\u0412\u0410\u0422\u042C",
    en: "UNLOCK"
  },
  "full.more": {
    ru: "\u0411\u041E\u041B\u042C\u0428\u0415 \u0413\u0415\u0420\u041E\u0419\u0421\u041A\u0418\u0425 \u0423\u0420\u041E\u0412\u041D\u0415\u0419 \u0418 \u0422\u0420\u0415\u0419\u041B\u041E\u0412",
    en: "MORE HERO LEVELS & TRAILS"
  },
  "full.buy": {
    ru: "\u041A\u0423\u041F\u0418\u0422\u042C",
    en: "BUY"
  },
  "full.buyPrice": {
    ru: "\u041A\u0423\u041F\u0418\u0422\u042C \xB7 {0}",
    en: "BUY \xB7 {0}"
  },
  "full.footer": {
    ru: "\u041D\u0430\u0432\u0441\u0435\u0433\u0434\u0430",
    en: "Forever"
  },
  "full.restore": {
    ru: "\u0412\u043E\u0441\u0441\u0442\u0430\u043D\u043E\u0432\u0438\u0442\u044C \u043F\u043E\u043A\u0443\u043F\u043A\u0438",
    en: "Restore purchases"
  },
  "full.restoreUnavailable": {
    ru: "\u0412\u043E\u0441\u0441\u0442\u0430\u043D\u043E\u0432\u043B\u0435\u043D\u0438\u0435 \u043F\u043E\u043A\u0443\u043F\u043E\u043A \u043F\u043E\u043A\u0430 \u043D\u0435\u0434\u043E\u0441\u0442\u0443\u043F\u043D\u043E \u0432 \u0432\u0435\u0431-\u0432\u0435\u0440\u0441\u0438\u0438.",
    en: "Restoring purchases is not available in the web version yet."
  },
  "full.active": {
    ru: "FULL \u0410\u041A\u0422\u0418\u0412\u0415\u041D",
    en: "FULL ACTIVE"
  },
  "full.runBonus": {
    ru: "\u0411\u043E\u043D\u0443\u0441 FULL \xD72",
    en: "FULL bonus \xD72"
  },
  "full.unavailable": {
    ru: "\u041F\u043E\u043A\u0443\u043F\u043A\u0438 \u0432 \u0432\u0435\u0431-\u0432\u0435\u0440\u0441\u0438\u0438 \u043F\u043E\u043A\u0430 \u043D\u0435\u0434\u043E\u0441\u0442\u0443\u043F\u043D\u044B.",
    en: "Purchases are not available in the web version yet."
  },
  "full.purchaseFailed": {
    ru: "\u041D\u0435 \u0443\u0434\u0430\u043B\u043E\u0441\u044C \u043F\u043E\u0434\u0442\u0432\u0435\u0440\u0434\u0438\u0442\u044C \u043F\u043E\u043A\u0443\u043F\u043A\u0443. \u041F\u043E\u043F\u0440\u043E\u0431\u0443\u0435\u043C \u0435\u0449\u0451 \u0440\u0430\u0437 \u043F\u0440\u0438 \u0441\u043B\u0435\u0434\u0443\u044E\u0449\u0435\u043C \u0437\u0430\u043F\u0443\u0441\u043A\u0435.",
    en: "We could not confirm the purchase. We will try again at the next launch."
  },
  "full.purchasePending": {
    ru: "\u041E\u043F\u043B\u0430\u0442\u0430 \u0435\u0449\u0451 \u043E\u0431\u0440\u0430\u0431\u0430\u0442\u044B\u0432\u0430\u0435\u0442\u0441\u044F. \u0415\u0441\u043B\u0438 \u0432\u044B \u043E\u043F\u043B\u0430\u0442\u0438\u043B\u0438, \u043F\u043E\u043B\u043D\u0430\u044F \u0432\u0435\u0440\u0441\u0438\u044F \u043E\u0442\u043A\u0440\u043E\u0435\u0442\u0441\u044F \u0441\u0430\u043C\u0430; \u043F\u0440\u043E\u0432\u0435\u0440\u0438\u0442\u044C \u043C\u043E\u0436\u043D\u043E \u043A\u043D\u043E\u043F\u043A\u043E\u0439 \xAB\u0412\u043E\u0441\u0441\u0442\u0430\u043D\u043E\u0432\u0438\u0442\u044C \u043F\u043E\u043A\u0443\u043F\u043A\u0438\xBB.",
    en: "The payment is still being processed. If you have paid, the full version opens by itself; you can check with the Restore purchases button."
  },
  "full.checkingPayment": {
    ru: "\u041F\u0440\u043E\u0432\u0435\u0440\u044F\u0435\u043C \u043E\u043F\u043B\u0430\u0442\u0443\u2026",
    en: "Checking the payment\u2026"
  },
  "full.restoreNothing": {
    ru: "\u041F\u043E\u043A\u0443\u043F\u043E\u043A \u0434\u043B\u044F \u0432\u043E\u0441\u0441\u0442\u0430\u043D\u043E\u0432\u043B\u0435\u043D\u0438\u044F \u043D\u0435 \u043D\u0430\u0448\u043B\u043E\u0441\u044C.",
    en: "There were no purchases to restore."
  },
  "full.loginRequired": {
    ru: "\u0412\u043E\u0439\u0434\u0438\u0442\u0435, \u0447\u0442\u043E\u0431\u044B \u043A\u0443\u043F\u0438\u0442\u044C \u043F\u043E\u043B\u043D\u0443\u044E \u0432\u0435\u0440\u0441\u0438\u044E: \u043F\u043E\u043A\u0443\u043F\u043A\u0430 \u0431\u0443\u0434\u0435\u0442 \u043F\u0440\u0438\u0432\u044F\u0437\u0430\u043D\u0430 \u043A \u0432\u0430\u0448\u0435\u043C\u0443 \u0430\u043A\u043A\u0430\u0443\u043D\u0442\u0443.",
    en: "Sign in to buy the full version and keep your purchase linked to your account."
  },
  "full.loginFailed": {
    ru: "\u041D\u0435 \u0443\u0434\u0430\u043B\u043E\u0441\u044C \u043E\u0442\u043A\u0440\u044B\u0442\u044C \u0432\u0445\u043E\u0434. \u041F\u043E\u043F\u0440\u043E\u0431\u0443\u0439\u0442\u0435 \u0435\u0449\u0451 \u0440\u0430\u0437.",
    en: "Could not open the sign-in. Please try again."
  },
  "full.loginForeign": {
    ru: "\u0412\u0430\u0448 Nekki ID \u043F\u0440\u0438\u0432\u044F\u0437\u0430\u043D \u043A \u0434\u0440\u0443\u0433\u043E\u043C\u0443 \u043F\u0440\u043E\u0444\u0438\u043B\u044E. \u041F\u0435\u0440\u0435\u043A\u043B\u044E\u0447\u0438\u0442\u044C \u043F\u0440\u043E\u0444\u0438\u043B\u044C \u043C\u043E\u0436\u043D\u043E \u0432 \u043D\u0430\u0441\u0442\u0440\u043E\u0439\u043A\u0430\u0445, \u0432 \u0441\u0442\u0440\u043E\u043A\u0435 \u0441\u0438\u043D\u0445\u0440\u043E\u043D\u0438\u0437\u0430\u0446\u0438\u0438.",
    en: "Your Nekki ID is linked to another profile. You can switch profiles in the settings, in the sync row."
  },
  "full.purchaseBusy": {
    ru: "\u041E\u043F\u043B\u0430\u0442\u0430 \u0443\u0436\u0435 \u043D\u0430\u0447\u0430\u0442\u0430 \u0432 \u0434\u0440\u0443\u0433\u043E\u043C \u043E\u043A\u043D\u0435. \u0417\u0430\u0432\u0435\u0440\u0448\u0438\u0442\u0435 \u0435\u0451 \u0442\u0430\u043C \u0438\u043B\u0438 \u043F\u043E\u0432\u0442\u043E\u0440\u0438\u0442\u0435 \u0447\u0435\u0440\u0435\u0437 \u0434\u0435\u0441\u044F\u0442\u044C \u043C\u0438\u043D\u0443\u0442.",
    en: "A payment has already been started in another window. Finish it there or try again in ten minutes."
  },
  "full.purchaseCancelled": {
    ru: "\u041E\u043F\u043B\u0430\u0442\u0430 \u043E\u0442\u043C\u0435\u043D\u0435\u043D\u0430.",
    en: "The payment was cancelled."
  },
  "full.thanks": {
    ru: "\u0421\u041F\u0410\u0421\u0418\u0411\u041E \u0417\u0410 \u041F\u041E\u041A\u0423\u041F\u041A\u0423!",
    en: "THANK YOU FOR YOUR PURCHASE!"
  },
  "full.unlocked": {
    ru: "\u041F\u043E\u043B\u043D\u0430\u044F \u0432\u0435\u0440\u0441\u0438\u044F \u043E\u0442\u043A\u0440\u044B\u0442\u0430",
    en: "Full version unlocked"
  },
  "skin.preview": {
    ru: "\u041F\u0420\u0415\u0412\u042C\u042E \u0413\u0415\u0420\u041E\u042F",
    en: "PREVIEW HERO"
  },
  "full.preview": {
    ru: "\u041F\u0420\u0415\u0412\u042C\u042E",
    en: "PREVIEW"
  },
  "skin.previewFull": {
    ru: "\u0413\u0435\u0440\u043E\u0439 \u0434\u043E\u0441\u0442\u0443\u043F\u0435\u043D \u0432 \u043F\u043E\u043B\u043D\u043E\u0439 \u0432\u0435\u0440\u0441\u0438\u0438.",
    en: "Unlock this hero with the full version."
  },
  "skin.previewLocked": {
    ru: "\u041E\u0442\u043A\u0440\u043E\u0439\u0442\u0435 \u0433\u0435\u0440\u043E\u044F, \u0447\u0442\u043E\u0431\u044B \u0438\u0433\u0440\u0430\u0442\u044C \u0437\u0430 \u043D\u0435\u0433\u043E.",
    en: "Unlock this hero to play as them."
  },
  "ratePreview.title": {
    ru: "\u041F\u0440\u0435\u0434\u043F\u0440\u043E\u0441\u043C\u043E\u0442\u0440 \u043E\u0446\u0435\u043D\u043A\u0438",
    en: "Rating preview"
  },
  "ratePreview.store": {
    ru: "\u041E\u0446\u0435\u043D\u043A\u0430 \u0432 \u043C\u0430\u0433\u0430\u0437\u0438\u043D\u0435",
    en: "Store review"
  },
  "ratePreview.storeDescription": {
    ru: "\u041D\u0430 \u0443\u0441\u0442\u0440\u043E\u0439\u0441\u0442\u0432\u0435 \u0437\u0434\u0435\u0441\u044C \u0432\u044B\u0437\u044B\u0432\u0430\u0435\u0442\u0441\u044F \u043E\u043A\u043D\u043E \u043E\u0446\u0435\u043D\u043A\u0438 App Store \u0438\u043B\u0438 Google Play. \u0421\u0435\u0439\u0447\u0430\u0441 \u044D\u0442\u043E \u0434\u0435\u043C\u043E\u043D\u0441\u0442\u0440\u0430\u0446\u0438\u044F.",
    en: "On a device, this requests the App Store or Google Play review dialog. This is a demonstration."
  },
  "ratePreview.done": {
    ru: "\u0421\u0446\u0435\u043D\u0430\u0440\u0438\u0439 \u0437\u0430\u0432\u0435\u0440\u0448\u0451\u043D. \u041C\u043E\u0436\u043D\u043E \u043F\u043E\u043F\u0440\u043E\u0431\u043E\u0432\u0430\u0442\u044C \u0434\u0440\u0443\u0433\u0443\u044E \u043E\u0446\u0435\u043D\u043A\u0443.",
    en: "The flow is complete. You can try another rating."
  },
  "ratePreview.later": {
    ru: "\u041F\u043E\u043A\u0430\u0437 \u043E\u0442\u043B\u043E\u0436\u0435\u043D. \u041E\u0446\u0435\u043D\u043A\u0430 \u043D\u0435 \u0432\u044B\u0441\u0442\u0430\u0432\u043B\u0435\u043D\u0430.",
    en: "The prompt was postponed. No rating was selected."
  },
  "ratePreview.replay": {
    ru: "\u041F\u043E\u0432\u0442\u043E\u0440\u0438\u0442\u044C",
    en: "Try again"
  },
  "ratePreview.continue": {
    ru: "\u041F\u0440\u043E\u0434\u043E\u043B\u0436\u0438\u0442\u044C",
    en: "Continue"
  },
  "ratePreview.reward": {
    ru: "\u0414\u0435\u043C\u043E\u043D\u0441\u0442\u0440\u0430\u0446\u0438\u043E\u043D\u043D\u0430\u044F \u043D\u0430\u0433\u0440\u0430\u0434\u0430",
    en: "Demo reward"
  },
  "tutorial.key": {
    ru: "\u041D\u0430\u0436\u043C\u0438\u0442\u0435 \u043A\u043B\u0430\u0432\u0438\u0448\u0443:",
    en: "Press a key:"
  },
  "screen.checkpoint": {
    ru: "\u0412\u0435\u0440\u043D\u0443\u0442\u044C\u0441\u044F \u043A \u0447\u0435\u043A\u043F\u043E\u0438\u043D\u0442\u0443",
    en: "Return to checkpoint"
  },
  "screen.counter": {
    ru: "{0}: {1} \u0438\u0437 {2}",
    en: "{0}: {1} of {2}"
  },
  "screen.levelStars": {
    ru: "{0}: \u0437\u0432\u0451\u0437\u0434\u044B {1} \u0438\u0437 {2}",
    en: "{0}: {1} of {2} stars"
  },
  "screen.levelLocked": {
    ru: "{0}: \u0437\u0430\u043A\u0440\u044B\u0442",
    en: "{0}: locked"
  },
  "start.touch": {
    ru: "\u041A\u041E\u0421\u041D\u0418\u0422\u0415\u0421\u042C, \u0427\u0422\u041E\u0411\u042B \u041D\u0410\u0427\u0410\u0422\u042C",
    en: "TAP TO START"
  },
  "start.key": {
    ru: "\u041D\u0410\u0416\u041C\u0418\u0422\u0415 \u041B\u042E\u0411\u0423\u042E \u041A\u041B\u0410\u0412\u0418\u0428\u0423",
    en: "PRESS ANY KEY"
  },
  "intro.hold": {
    ru: "\u0423\u0414\u0415\u0420\u0416\u0418\u0412\u0410\u0419\u0422\u0415 \u0414\u041B\u042F \u041F\u0420\u041E\u041F\u0423\u0421\u041A\u0410",
    en: "HOLD TO SKIP"
  },
  "intro.holdKey": {
    ru: "\u0423\u0414\u0415\u0420\u0416\u0418\u0412\u0410\u0419\u0422\u0415 \u041B\u042E\u0411\u0423\u042E \u041A\u041D\u041E\u041F\u041A\u0423 \u0414\u041B\u042F \u041F\u0420\u041E\u041F\u0423\u0421\u041A\u0410",
    en: "HOLD ANY BUTTON TO SKIP"
  },
  "start.consent": {
    ru: "\u041D\u0430\u0447\u0438\u043D\u0430\u044F \u0438\u0433\u0440\u0443, \u0432\u044B \u043F\u0440\u0438\u043D\u0438\u043C\u0430\u0435\u0442\u0435 <link>\u043F\u043E\u043B\u0438\u0442\u0438\u043A\u0443 \u043A\u043E\u043D\u0444\u0438\u0434\u0435\u043D\u0446\u0438\u0430\u043B\u044C\u043D\u043E\u0441\u0442\u0438</link> \u0438 <link>\u0443\u0441\u043B\u043E\u0432\u0438\u044F \u043F\u043E\u043B\u044C\u0437\u043E\u0432\u0430\u043D\u0438\u044F</link>",
    en: "By starting the game you accept the <link>Privacy Policy</link> and <link>Terms of Use</link>"
  },
  "start.challenge": {
    ru: "\u0417\u0412\u0401\u0417\u0414\u041D\u041E\u0415 \u0418\u0421\u041F\u042B\u0422\u0410\u041D\u0418\u0415",
    en: "Star Challenge"
  },
  "start.endsIn": {
    ru: "\u041E\u0441\u0442\u0430\u043B\u043E\u0441\u044C",
    en: "Ends in"
  },
  "start.starReward": {
    ru: "\u041D\u0430\u0433\u0440\u0430\u0434\u0430 \u0437\u0430 \u043A\u0430\u0436\u0434\u0443\u044E \u043D\u043E\u0432\u0443\u044E \u0437\u0432\u0435\u0437\u0434\u0443:",
    en: "Get a reward for every new Star you earn:"
  },
  "start.play": {
    ru: "\u0418\u0413\u0420\u0410\u0422\u042C",
    en: "Play"
  },
  "skin.heroMode": {
    ru: "\u0420\u0415\u0416\u0418\u041C \u0413\u0415\u0420\u041E\u042F",
    en: "HERO MODE"
  },
  "extras.title": {
    ru: "\u0414\u041E\u041F\u041E\u041B\u041D\u0418\u0422\u0415\u041B\u042C\u041D\u041E",
    en: "EXTRAS"
  },
  "extras.empty": {
    ru: "\u0421\u0435\u0439\u0447\u0430\u0441 \u043D\u0435\u0442 \u0434\u043E\u0441\u0442\u0443\u043F\u043D\u044B\u0445 \u043F\u0440\u0435\u0434\u043B\u043E\u0436\u0435\u043D\u0438\u0439.",
    en: "No offers available right now."
  },
  "achievements.title": {
    ru: "\u0414\u043E\u0441\u0442\u0438\u0436\u0435\u043D\u0438\u044F",
    en: "Achievements"
  },
  "achievements.unlocked": {
    ru: "\u0414\u043E\u0441\u0442\u0438\u0436\u0435\u043D\u0438\u0435 \u043F\u043E\u043B\u0443\u0447\u0435\u043D\u043E",
    en: "Achievement unlocked"
  },
  "achievements.all": {
    ru: "\u0412\u0441\u0435",
    en: "All"
  },
  "achievements.earned": {
    ru: "\u041F\u043E\u043B\u0443\u0447\u0435\u043D\u044B",
    en: "Unlocked"
  },
  "achievements.locked": {
    ru: "\u041D\u0435 \u043F\u043E\u043B\u0443\u0447\u0435\u043D\u044B",
    en: "Locked"
  },
  "achievements.empty": {
    ru: "\u0417\u0434\u0435\u0441\u044C \u043F\u043E\u043A\u0430 \u043F\u0443\u0441\u0442\u043E.",
    en: "Nothing here yet."
  },
  "achievements.done": {
    ru: "\u041F\u043E\u043B\u0443\u0447\u0435\u043D\u043E",
    en: "Unlocked"
  },
  "achievements.progress": {
    ru: "\u041F\u0440\u043E\u0433\u0440\u0435\u0441\u0441",
    en: "Progress"
  },
  "achievements.unavailable": {
    ru: "\u041F\u043E\u043A\u0430 \u043D\u0435\u0434\u043E\u0441\u0442\u0443\u043F\u043D\u043E",
    en: "Not available yet"
  },
  "achievements.ofTotal": {
    ru: "\u043F\u043E\u043B\u0443\u0447\u0435\u043D\u043E",
    en: "unlocked"
  },
  "achievement.clumsy": {
    ru: "\u0423\u043F\u0441",
    en: "Oops"
  },
  "achievement.clumsy.condition": {
    ru: "\u0420\u0430\u0437\u0431\u0438\u0442\u044C 10 \u043E\u043A\u043E\u043D",
    en: "Break 10 windows"
  },
  "achievement.seven-years-bad-luck": {
    ru: "\u0421\u0435\u043C\u044C \u043B\u0435\u0442 \u043D\u0435\u0441\u0447\u0430\u0441\u0442\u0438\u0439!",
    en: "Seven years bad luck!"
  },
  "achievement.seven-years-bad-luck.condition": {
    ru: "\u0420\u0430\u0437\u0431\u0438\u0442\u044C 25 \u043E\u043A\u043E\u043D",
    en: "Break 25 windows"
  },
  "achievement.rebel": {
    ru: "\u0411\u0443\u043D\u0442\u0430\u0440\u044C",
    en: "Rebel"
  },
  "achievement.rebel.condition": {
    ru: "\u0420\u0430\u0437\u0431\u0438\u0442\u044C 50 \u043E\u043A\u043E\u043D",
    en: "Break 50 windows"
  },
  "achievement.tripped": {
    ru: "\u0421\u043F\u043E\u0442\u043A\u043D\u0443\u043B\u0441\u044F",
    en: "Tripped"
  },
  "achievement.tripped.condition": {
    ru: "\u041F\u043E\u0433\u0438\u0431\u043D\u0443\u0442\u044C 1 \u0440\u0430\u0437",
    en: "Die once"
  },
  "achievement.stunt-performer": {
    ru: "\u041A\u0430\u0441\u043A\u0430\u0434\u0451\u0440",
    en: "Stunt performer"
  },
  "achievement.stunt-performer.condition": {
    ru: "\u041F\u043E\u0433\u0438\u0431\u043D\u0443\u0442\u044C \u043D\u0430 \u043F\u043E\u043B\u043D\u043E\u0439 \u0441\u043A\u043E\u0440\u043E\u0441\u0442\u0438 30 \u0440\u0430\u0437",
    en: "Die at full speed 30 times"
  },
  "achievement.little-walk": {
    ru: "\u041F\u0440\u043E\u0433\u0443\u043B\u043A\u0430",
    en: "Little Walk"
  },
  "achievement.little-walk.condition": {
    ru: "\u041F\u0440\u043E\u0431\u0435\u0436\u0430\u0442\u044C 5\xA0000 \u043C\u0435\u0442\u0440\u043E\u0432",
    en: "Run 5,000 metres"
  },
  "achievement.excursion": {
    ru: "\u042D\u043A\u0441\u043A\u0443\u0440\u0441\u0438\u044F",
    en: "Excursion"
  },
  "achievement.excursion.condition": {
    ru: "\u041F\u0440\u043E\u0431\u0435\u0436\u0430\u0442\u044C 15\xA0000 \u043C\u0435\u0442\u0440\u043E\u0432",
    en: "Run 15,000 metres"
  },
  "achievement.tramp": {
    ru: "\u0411\u0440\u043E\u0434\u044F\u0433\u0430",
    en: "Tramp"
  },
  "achievement.tramp.condition": {
    ru: "\u041F\u0440\u043E\u0431\u0435\u0436\u0430\u0442\u044C 50\xA0000 \u043C\u0435\u0442\u0440\u043E\u0432",
    en: "Run 50,000 metres"
  },
  "achievement.marathon": {
    ru: "\u041C\u0430\u0440\u0430\u0444\u043E\u043D",
    en: "Marathon"
  },
  "achievement.marathon.condition": {
    ru: "\u041F\u0440\u043E\u0431\u0435\u0436\u0430\u0442\u044C 100\xA0000 \u043C\u0435\u0442\u0440\u043E\u0432",
    en: "Run 100,000 metres"
  },
  "achievement.showtime": {
    ru: "\u0428\u043E\u0443 \u043D\u0430\u0447\u0438\u043D\u0430\u0435\u0442\u0441\u044F",
    en: "Showtime"
  },
  "achievement.showtime.condition": {
    ru: "\u0412\u044B\u043F\u043E\u043B\u043D\u0438\u0442\u044C 20 \u0442\u0440\u044E\u043A\u043E\u0432",
    en: "Perform 20 tricks"
  },
  "achievement.trickster": {
    ru: "\u0422\u0440\u044E\u043A\u0430\u0447",
    en: "Trickster"
  },
  "achievement.trickster.condition": {
    ru: "\u0412\u044B\u043F\u043E\u043B\u043D\u0438\u0442\u044C 100 \u0442\u0440\u044E\u043A\u043E\u0432",
    en: "Perform 100 tricks"
  },
  "achievement.virtuoso": {
    ru: "\u0412\u0438\u0440\u0442\u0443\u043E\u0437",
    en: "Virtuoso"
  },
  "achievement.virtuoso.condition": {
    ru: "\u0412\u044B\u043F\u043E\u043B\u043D\u0438\u0442\u044C 500 \u0442\u0440\u044E\u043A\u043E\u0432",
    en: "Perform 500 tricks"
  },
  "achievement.runner": {
    ru: "\u0411\u0435\u0433\u0443\u043D",
    en: "Runner"
  },
  "achievement.runner.condition": {
    ru: "\u041F\u043E\u043B\u0443\u0447\u0438\u0442\u044C 10 \u0437\u0432\u0451\u0437\u0434",
    en: "Earn 10 stars"
  },
  "achievement.sprinter": {
    ru: "\u0421\u043F\u0440\u0438\u043D\u0442\u0435\u0440",
    en: "Sprinter"
  },
  "achievement.sprinter.condition": {
    ru: "\u041F\u043E\u043B\u0443\u0447\u0438\u0442\u044C 30 \u0437\u0432\u0451\u0437\u0434 \u0438 \u043E\u0442\u043A\u0440\u044B\u0442\u044C \u0440\u0435\u0436\u0438\u043C \xAB\u0425\u0430\u0440\u0434\xBB",
    en: "Earn 30 stars and unlock Hard mode"
  },
  "achievement.artist": {
    ru: "\u0410\u0440\u0442\u0438\u0441\u0442",
    en: "Artist"
  },
  "achievement.artist.condition": {
    ru: "\u041F\u043E\u043B\u0443\u0447\u0438\u0442\u044C 100 \u0437\u0432\u0451\u0437\u0434",
    en: "Earn 100 stars"
  },
  "achievement.acrobat": {
    ru: "\u0410\u043A\u0440\u043E\u0431\u0430\u0442",
    en: "Acrobat"
  },
  "achievement.acrobat.condition": {
    ru: "\u041F\u043E\u043B\u0443\u0447\u0438\u0442\u044C 200 \u0437\u0432\u0451\u0437\u0434",
    en: "Earn 200 stars"
  },
  "achievement.traceur": {
    ru: "\u0422\u0440\u0435\u0439\u0441\u0435\u0440",
    en: "Traceur"
  },
  "achievement.traceur.condition": {
    ru: "\u041F\u043E\u043B\u0443\u0447\u0438\u0442\u044C 500 \u0437\u0432\u0451\u0437\u0434",
    en: "Earn 500 stars"
  },
  "achievement.perfectionist": {
    ru: "\u041F\u0435\u0440\u0444\u0435\u043A\u0446\u0438\u043E\u043D\u0438\u0441\u0442",
    en: "Perfectionist"
  },
  "achievement.perfectionist.condition": {
    ru: "\u041F\u043E\u043B\u0443\u0447\u0438\u0442\u044C \u0432\u0441\u0435 \u0437\u0432\u0451\u0437\u0434\u044B \u0441\u044E\u0436\u0435\u0442\u0430 \u0432 \u0440\u0435\u0436\u0438\u043C\u0435 \xAB\u041A\u043B\u0430\u0441\u0441\u0438\u043A\u0430\xBB",
    en: "Earn every Story star in Classic"
  },
  "achievement.true-master": {
    ru: "\u0418\u0441\u0442\u0438\u043D\u043D\u044B\u0439 \u043C\u0430\u0441\u0442\u0435\u0440",
    en: "True master"
  },
  "achievement.true-master.condition": {
    ru: "\u041F\u043E\u043B\u0443\u0447\u0438\u0442\u044C 3 \u0437\u0432\u0435\u0437\u0434\u044B \u043D\u0430 \u0432\u0441\u0435\u0445 33 \u0442\u0440\u0430\u0441\u0441\u0430\u0445 \u0440\u0435\u0436\u0438\u043C\u0430 \xAB\u0425\u0430\u0440\u0434\xBB",
    en: "Get 3 stars on all 33 Hard tracks"
  },
  "achievement.hero-debut": {
    ru: "\u0414\u0435\u0431\u044E\u0442 \u0433\u0435\u0440\u043E\u044F",
    en: "Hero Debut"
  },
  "achievement.hero-debut.condition": {
    ru: "\u041F\u0440\u043E\u0439\u0442\u0438 \u0443\u0440\u043E\u0432\u0435\u043D\u044C \u0433\u0435\u0440\u043E\u0439\u0441\u043A\u043E\u0433\u043E \u0440\u0435\u0436\u0438\u043C\u0430",
    en: "Finish a Hero Mode level"
  },
  "achievement.hero": {
    ru: "\u0413\u0435\u0440\u043E\u0439",
    en: "Hero"
  },
  "achievement.hero.condition": {
    ru: "\u041F\u0440\u043E\u0439\u0442\u0438 \u0443\u0440\u043E\u0432\u0435\u043D\u044C \u0433\u0435\u0440\u043E\u0439\u0441\u043A\u043E\u0433\u043E \u0440\u0435\u0436\u0438\u043C\u0430 \u043D\u0430 3 \u0437\u0432\u0435\u0437\u0434\u044B",
    en: "Get 3 stars on a Hero Mode level"
  },
  "achievement.hero-adept": {
    ru: "\u0410\u0434\u0435\u043F\u0442 \u0433\u0435\u0440\u043E\u0435\u0432",
    en: "Hero adept"
  },
  "achievement.hero-adept.condition": {
    ru: "\u041F\u043E\u043B\u0443\u0447\u0438\u0442\u044C 3 \u0437\u0432\u0435\u0437\u0434\u044B \u043D\u0430 10 \u0443\u0440\u043E\u0432\u043D\u044F\u0445 \u0433\u0435\u0440\u043E\u0439\u0441\u043A\u043E\u0433\u043E \u0440\u0435\u0436\u0438\u043C\u0430",
    en: "Get 3 stars on 10 Hero Mode levels"
  },
  "achievement.hero-veteran": {
    ru: "\u0412\u0435\u0442\u0435\u0440\u0430\u043D \u0433\u0435\u0440\u043E\u0435\u0432",
    en: "Hero veteran"
  },
  "achievement.hero-veteran.condition": {
    ru: "\u041F\u043E\u043B\u0443\u0447\u0438\u0442\u044C 3 \u0437\u0432\u0435\u0437\u0434\u044B \u043D\u0430 20 \u0443\u0440\u043E\u0432\u043D\u044F\u0445 \u0433\u0435\u0440\u043E\u0439\u0441\u043A\u043E\u0433\u043E \u0440\u0435\u0436\u0438\u043C\u0430",
    en: "Get 3 stars on 20 Hero Mode levels"
  },
  "achievement.hero-master": {
    ru: "\u041C\u0430\u0441\u0442\u0435\u0440 \u0433\u0435\u0440\u043E\u0435\u0432",
    en: "Hero master"
  },
  "achievement.hero-master.condition": {
    ru: "\u041F\u043E\u043B\u0443\u0447\u0438\u0442\u044C 3 \u0437\u0432\u0435\u0437\u0434\u044B \u043D\u0430 80 \u0443\u0440\u043E\u0432\u043D\u044F\u0445 \u0433\u0435\u0440\u043E\u0439\u0441\u043A\u043E\u0433\u043E \u0440\u0435\u0436\u0438\u043C\u0430",
    en: "Get 3 stars on 80 Hero Mode levels"
  },
  "achievement.true-hero": {
    ru: "\u0418\u0441\u0442\u0438\u043D\u043D\u044B\u0439 \u0433\u0435\u0440\u043E\u0439",
    en: "True hero"
  },
  "achievement.true-hero.condition": {
    ru: "\u041F\u043E\u043B\u0443\u0447\u0438\u0442\u044C 3 \u0437\u0432\u0435\u0437\u0434\u044B \u043D\u0430 \u0432\u0441\u0435\u0445 101 \u0443\u0440\u043E\u0432\u043D\u044F\u0445 \u0433\u0435\u0440\u043E\u0439\u0441\u043A\u043E\u0433\u043E \u0440\u0435\u0436\u0438\u043C\u0430",
    en: "Get 3 stars on all 101 Hero Mode levels"
  },
  "achievement.rookie": {
    ru: "\u041D\u043E\u0432\u0438\u0447\u043E\u043A",
    en: "Rookie"
  },
  "achievement.rookie.condition": {
    ru: "\u041F\u0440\u043E\u0439\u0442\u0438 \u0432\u0441\u0435 \u0441\u044E\u0436\u0435\u0442\u043D\u044B\u0435 \u0442\u0440\u0430\u0441\u0441\u044B: \u0426\u0435\u043D\u0442\u0440, \u041A\u043B\u0430\u0441\u0441\u0438\u043A\u0430",
    en: "Finish every Story track: Downtown, Classic"
  },
  "achievement.local-hero": {
    ru: "\u041C\u0435\u0441\u0442\u043D\u044B\u0439 \u0433\u0435\u0440\u043E\u0439",
    en: "Local Hero"
  },
  "achievement.local-hero.condition": {
    ru: "\u041F\u043E\u043B\u0443\u0447\u0438\u0442\u044C 3 \u0437\u0432\u0435\u0437\u0434\u044B \u043D\u0430 \u043A\u0430\u0436\u0434\u043E\u0439 \u0441\u044E\u0436\u0435\u0442\u043D\u043E\u0439 \u0442\u0440\u0430\u0441\u0441\u0435: \u0426\u0435\u043D\u0442\u0440, \u041A\u043B\u0430\u0441\u0441\u0438\u043A\u0430",
    en: "Get 3 stars on each Story track: Downtown, Classic"
  },
  "achievement.urban-legend": {
    ru: "\u0413\u043E\u0440\u043E\u0434\u0441\u043A\u0430\u044F \u043B\u0435\u0433\u0435\u043D\u0434\u0430",
    en: "Urban Legend"
  },
  "achievement.urban-legend.condition": {
    ru: "\u041F\u043E\u043B\u0443\u0447\u0438\u0442\u044C 3 \u0437\u0432\u0435\u0437\u0434\u044B \u043D\u0430 \u043A\u0430\u0436\u0434\u043E\u0439 \u0441\u044E\u0436\u0435\u0442\u043D\u043E\u0439 \u0442\u0440\u0430\u0441\u0441\u0435: \u0426\u0435\u043D\u0442\u0440, \u041A\u043B\u0430\u0441\u0441\u0438\u043A\u0430 \u0438 \u0425\u0430\u0440\u0434",
    en: "Get 3 stars on each Story track: Downtown, Classic and Hard"
  },
  "achievement.crane-driver": {
    ru: "\u041A\u0440\u0430\u043D\u043E\u0432\u0449\u0438\u043A",
    en: "Crane Driver"
  },
  "achievement.crane-driver.condition": {
    ru: "\u041F\u0440\u043E\u0439\u0442\u0438 \u0432\u0441\u0435 \u0441\u044E\u0436\u0435\u0442\u043D\u044B\u0435 \u0442\u0440\u0430\u0441\u0441\u044B: \u0421\u0442\u0440\u043E\u0439\u043A\u0430, \u041A\u043B\u0430\u0441\u0441\u0438\u043A\u0430",
    en: "Finish every Story track: Construction Yard, Classic"
  },
  "achievement.foreman": {
    ru: "\u041F\u0440\u043E\u0440\u0430\u0431",
    en: "Foreman"
  },
  "achievement.foreman.condition": {
    ru: "\u041F\u043E\u043B\u0443\u0447\u0438\u0442\u044C 3 \u0437\u0432\u0435\u0437\u0434\u044B \u043D\u0430 \u043A\u0430\u0436\u0434\u043E\u0439 \u0441\u044E\u0436\u0435\u0442\u043D\u043E\u0439 \u0442\u0440\u0430\u0441\u0441\u0435: \u0421\u0442\u0440\u043E\u0439\u043A\u0430, \u041A\u043B\u0430\u0441\u0441\u0438\u043A\u0430",
    en: "Get 3 stars on each Story track: Construction Yard, Classic"
  },
  "achievement.architect": {
    ru: "\u0410\u0440\u0445\u0438\u0442\u0435\u043A\u0442\u043E\u0440",
    en: "Architect"
  },
  "achievement.architect.condition": {
    ru: "\u041F\u043E\u043B\u0443\u0447\u0438\u0442\u044C 3 \u0437\u0432\u0435\u0437\u0434\u044B \u043D\u0430 \u043A\u0430\u0436\u0434\u043E\u0439 \u0441\u044E\u0436\u0435\u0442\u043D\u043E\u0439 \u0442\u0440\u0430\u0441\u0441\u0435: \u0421\u0442\u0440\u043E\u0439\u043A\u0430, \u041A\u043B\u0430\u0441\u0441\u0438\u043A\u0430 \u0438 \u0425\u0430\u0440\u0434",
    en: "Get 3 stars on each Story track: Construction Yard, Classic and Hard"
  },
  "achievement.scholar": {
    ru: "\u0428\u043A\u043E\u043B\u044F\u0440",
    en: "Scholar"
  },
  "achievement.scholar.condition": {
    ru: "\u041F\u0440\u043E\u0439\u0442\u0438 \u0432\u0441\u0435 \u0441\u044E\u0436\u0435\u0442\u043D\u044B\u0435 \u0442\u0440\u0430\u0441\u0441\u044B: \u0422\u0435\u0445\u043D\u043E\u043F\u0430\u0440\u043A, \u041A\u043B\u0430\u0441\u0441\u0438\u043A\u0430",
    en: "Finish every Story track: Technopark, Classic"
  },
  "achievement.phd": {
    ru: "\u041A\u0430\u043D\u0434\u0438\u0434\u0430\u0442 \u043D\u0430\u0443\u043A",
    en: "PhD"
  },
  "achievement.phd.condition": {
    ru: "\u041F\u043E\u043B\u0443\u0447\u0438\u0442\u044C 3 \u0437\u0432\u0435\u0437\u0434\u044B \u043D\u0430 \u043A\u0430\u0436\u0434\u043E\u0439 \u0441\u044E\u0436\u0435\u0442\u043D\u043E\u0439 \u0442\u0440\u0430\u0441\u0441\u0435: \u0422\u0435\u0445\u043D\u043E\u043F\u0430\u0440\u043A, \u041A\u043B\u0430\u0441\u0441\u0438\u043A\u0430",
    en: "Get 3 stars on each Story track: Technopark, Classic"
  },
  "achievement.academician": {
    ru: "\u0410\u043A\u0430\u0434\u0435\u043C\u0438\u043A",
    en: "Academician"
  },
  "achievement.academician.condition": {
    ru: "\u041F\u043E\u043B\u0443\u0447\u0438\u0442\u044C 3 \u0437\u0432\u0435\u0437\u0434\u044B \u043D\u0430 \u043A\u0430\u0436\u0434\u043E\u0439 \u0441\u044E\u0436\u0435\u0442\u043D\u043E\u0439 \u0442\u0440\u0430\u0441\u0441\u0435: \u0422\u0435\u0445\u043D\u043E\u043F\u0430\u0440\u043A, \u041A\u043B\u0430\u0441\u0441\u0438\u043A\u0430 \u0438 \u0425\u0430\u0440\u0434",
    en: "Get 3 stars on each Story track: Technopark, Classic and Hard"
  },
  "achievement.hardened": {
    ru: "\u0417\u0430\u043A\u0430\u043B\u0451\u043D\u043D\u044B\u0439",
    en: "Hardened"
  },
  "achievement.hardened.condition": {
    ru: "\u041F\u0440\u043E\u0439\u0442\u0438 \u0432\u0441\u0435 \u0442\u0440\u0430\u0441\u0441\u044B \u043E\u0434\u043D\u043E\u0439 \u0433\u043B\u0430\u0432\u044B \u0432 \u0440\u0435\u0436\u0438\u043C\u0435 \xAB\u0425\u0430\u0440\u0434\xBB",
    en: "Finish every track of one chapter in Hard"
  },
  "achievement.debutant": {
    ru: "\u0414\u0435\u0431\u044E\u0442\u0430\u043D\u0442",
    en: "Debutant"
  },
  "achievement.debutant.condition": {
    ru: "\u041D\u0430\u0447\u0430\u0442\u044C \u0437\u0430\u0431\u0435\u0433 \u043D\u043E\u0432\u044B\u043C \u0433\u0435\u0440\u043E\u0435\u043C",
    en: "Start a run with a new hero"
  },
  "achievement.hidden-room": {
    ru: "\u0422\u0430\u0439\u043D\u0430\u044F \u043A\u043E\u043C\u043D\u0430\u0442\u0430",
    en: "Hidden Room"
  },
  "achievement.hidden-room.condition": {
    ru: "\u041D\u0430\u0439\u0442\u0438 \u0442\u0430\u0439\u043D\u0443\u044E \u043A\u043E\u043C\u043D\u0430\u0442\u0443",
    en: "Find the hidden room"
  },
  "achievement.personal-best": {
    ru: "\u041B\u0438\u0447\u043D\u044B\u0439 \u0440\u0435\u043A\u043E\u0440\u0434",
    en: "Personal Best"
  },
  "achievement.personal-best.condition": {
    ru: "\u041F\u043E\u0431\u0438\u0442\u044C \u0441\u0432\u043E\u0439 \u0440\u0435\u043A\u043E\u0440\u0434 \u0432\u0440\u0435\u043C\u0435\u043D\u0438 \u043D\u0430 \u0442\u0440\u0430\u0441\u0441\u0435",
    en: "Beat your best time on a track"
  },
  "achievement.surefooted": {
    ru: "\u0422\u0432\u0451\u0440\u0434\u0430\u044F \u043F\u043E\u0441\u0442\u0443\u043F\u044C",
    en: "Surefooted"
  },
  "achievement.surefooted.condition": {
    ru: "\u041F\u0440\u043E\u0439\u0442\u0438 \u0442\u0440\u0430\u0441\u0441\u0443, \u043D\u0438 \u0440\u0430\u0437\u0443 \u043D\u0435 \u0441\u043F\u043E\u0442\u043A\u043D\u0443\u0432\u0448\u0438\u0441\u044C",
    en: "Finish a track without stumbling"
  },
  "achievement.flash": {
    ru: "\u041C\u043E\u043B\u043D\u0438\u044F",
    en: "Flash"
  },
  "achievement.flash.condition": {
    ru: "\u041F\u0440\u043E\u0439\u0442\u0438 \u0442\u0440\u0430\u0441\u0441\u0443 \u0431\u044B\u0441\u0442\u0440\u0435\u0435 45 \u0441\u0435\u043A\u0443\u043D\u0434",
    en: "Finish a track in under 45 seconds"
  },
  "achievement.friendship": {
    ru: "\u0414\u0440\u0443\u0436\u0431\u0430",
    en: "Friendship"
  },
  "achievement.friendship.condition": {
    ru: "\u041F\u0440\u043E\u0434\u0435\u0440\u0436\u0430\u0442\u044C\u0441\u044F \u0440\u044F\u0434\u043E\u043C \u0441 \u043E\u0445\u043E\u0442\u043D\u0438\u043A\u043E\u043C \u043D\u0435 \u043C\u0435\u043D\u0435\u0435 3 \u0441\u0435\u043A\u0443\u043D\u0434",
    en: "Stay near the Hunter for at least 3 seconds"
  },
  "achievement.lazy": {
    ru: "\u041B\u0435\u043D\u0442\u044F\u0439",
    en: "Lazy"
  },
  "achievement.lazy.condition": {
    ru: "\u041F\u0440\u043E\u0439\u0442\u0438 \u0442\u0440\u0430\u0441\u0441\u0443 \u0431\u0435\u0437 \u0441\u043E\u0431\u0440\u0430\u043D\u043D\u044B\u0445 \u0431\u043E\u043D\u0443\u0441\u043E\u0432 \u0438 \u0432\u044B\u043F\u043E\u043B\u043D\u0435\u043D\u043D\u044B\u0445 \u0442\u0440\u044E\u043A\u043E\u0432",
    en: "Finish a track with no bonuses collected or tricks performed"
  },
  "achievement.case-opener": {
    ru: "\u041E\u0442\u043A\u0440\u044B\u0432\u0430\u0442\u0435\u043B\u044C \u043A\u0435\u0439\u0441\u043E\u0432",
    en: "Case Opener"
  },
  "achievement.case-opener.condition": {
    ru: "\u041E\u0442\u043A\u0440\u044B\u0442\u044C 10 \u043A\u0435\u0439\u0441\u043E\u0432",
    en: "Open 10 cases"
  },
  "achievement.case-hoarder": {
    ru: "\u0421\u043E\u0431\u0438\u0440\u0430\u0442\u0435\u043B\u044C \u043A\u0435\u0439\u0441\u043E\u0432",
    en: "Case Hoarder"
  },
  "achievement.case-hoarder.condition": {
    ru: "\u041E\u0442\u043A\u0440\u044B\u0442\u044C 50 \u043A\u0435\u0439\u0441\u043E\u0432",
    en: "Open 50 cases"
  },
  "achievement.case-magnate": {
    ru: "\u041A\u0435\u0439\u0441\u043E\u0432\u044B\u0439 \u043C\u0430\u0433\u043D\u0430\u0442",
    en: "Case Magnate"
  },
  "achievement.case-magnate.condition": {
    ru: "\u041E\u0442\u043A\u0440\u044B\u0442\u044C 200 \u043A\u0435\u0439\u0441\u043E\u0432",
    en: "Open 200 cases"
  },
  "achievement.jackpot": {
    ru: "\u0414\u0436\u0435\u043A\u043F\u043E\u0442",
    en: "Jackpot"
  },
  "achievement.jackpot.condition": {
    ru: "\u041E\u0442\u043A\u0440\u044B\u0442\u044C \u043F\u0440\u0435\u043C\u0438\u0443\u043C-\u043F\u043B\u044E\u0441 \u043A\u0435\u0439\u0441",
    en: "Open a Premium Plus case"
  },
  "achievement.recruiter": {
    ru: "\u0412\u0435\u0440\u0431\u043E\u0432\u0449\u0438\u043A",
    en: "Recruiter"
  },
  "achievement.recruiter.condition": {
    ru: "\u041E\u0442\u043A\u0440\u044B\u0442\u044C \u0433\u0435\u0440\u043E\u044F",
    en: "Unlock a hero"
  },
  "achievement.full-roster": {
    ru: "\u041F\u043E\u043B\u043D\u044B\u0439 \u0441\u043E\u0441\u0442\u0430\u0432",
    en: "Full Roster"
  },
  "achievement.full-roster.condition": {
    ru: "\u0421\u043E\u0431\u0440\u0430\u0442\u044C 13 \u0433\u0435\u0440\u043E\u0435\u0432",
    en: "Collect 13 heroes"
  },
  "achievement.trailblazer": {
    ru: "\u041F\u0435\u0440\u0432\u043E\u043F\u0440\u043E\u0445\u043E\u0434\u0435\u0446",
    en: "Trailblazer"
  },
  "achievement.trailblazer.condition": {
    ru: "\u041E\u0442\u043A\u0440\u044B\u0442\u044C \u0442\u0440\u0435\u0439\u043B",
    en: "Unlock a trail"
  },
  "achievement.comet-tail": {
    ru: "\u0425\u0432\u043E\u0441\u0442 \u043A\u043E\u043C\u0435\u0442\u044B",
    en: "Comet Tail"
  },
  "achievement.comet-tail.condition": {
    ru: "\u041E\u0442\u043A\u0440\u044B\u0442\u044C 21 \u0442\u0440\u0435\u0439\u043B",
    en: "Unlock 21 trails"
  },
  "achievement.regular": {
    ru: "\u0417\u0430\u0432\u0441\u0435\u0433\u0434\u0430\u0442\u0430\u0439",
    en: "Regular"
  },
  "achievement.regular.condition": {
    ru: "\u0418\u0433\u0440\u0430\u0442\u044C 30 \u0434\u043D\u0435\u0439 \u043F\u043E\u0434\u0440\u044F\u0434",
    en: "Play 30 days in a row"
  },
  "result.victory": {
    ru: "\u0423\u0420\u041E\u0412\u0415\u041D\u042C \u041F\u0420\u041E\u0419\u0414\u0415\u041D",
    en: "LEVEL COMPLETE"
  },
  "result.arrest": {
    ru: "\u041F\u041E\u041F\u0410\u041B\u0421\u042F",
    en: "CAUGHT"
  },
  "result.next": {
    ru: "\u0414\u0410\u041B\u042C\u0428\u0415",
    en: "CONTINUE"
  },
  "result.retry": {
    ru: "\u0417\u0410\u041D\u041E\u0412\u041E",
    en: "RETRY"
  },
  "result.challengeDone": {
    ru: "\u0418\u0421\u041F\u042B\u0422\u0410\u041D\u0418\u0415 \u041F\u0420\u041E\u0419\u0414\u0415\u041D\u041E",
    en: "Challenge Completed"
  },
  "result.yourReward": {
    ru: "\u0412\u0410\u0428\u0410 \u041D\u0410\u0413\u0420\u0410\u0414\u0410:",
    en: "Your Reward:"
  },
  "result.collectionDone": {
    ru: "\u0412\u0421\u0415 \u0413\u0415\u0420\u041E\u0418 \u041E\u0422\u041A\u0420\u042B\u0422\u042B",
    en: "ALL HEROES UNLOCKED"
  },
  "result.levels": {
    ru: "\u0412 \u041C\u0415\u041D\u042E",
    en: "MENU"
  },
  "result.double": {
    ru: "\xD72 \u041C\u041E\u041D\u0415\u0422\u042B \u{1F3AC}",
    en: "\xD72 COINS \u{1F3AC}"
  },
  "result.levelDone": {
    ru: "\u0423\u0420\u041E\u0412\u0415\u041D\u042C {0} \u041F\u0420\u041E\u0419\u0414\u0415\u041D",
    en: "LEVEL {0} COMPLETED"
  },
  "result.newRecord": {
    ru: "\u041D\u041E\u0412\u041E\u0415 \u041B\u0423\u0427\u0428\u0415\u0415 \u0412\u0420\u0415\u041C\u042F!",
    en: "NEW BEST TIME!"
  },
  "result.coinsCollected": {
    ru: "\u0421\u043E\u0431\u0440\u0430\u043D\u043E \u043C\u043E\u043D\u0435\u0442",
    en: "Coins collected"
  },
  "result.adBonus": {
    ru: "\u0411\u043E\u043D\u0443\u0441 \u0437\u0430 \u0440\u043E\u043B\u0438\u043A",
    en: "Ad bonus"
  },
  "result.overall": {
    ru: "\u0412\u0441\u0435\u0433\u043E",
    en: "Total"
  },
  "result.coins": {
    ru: "+{0} \u043C\u043E\u043D\u0435\u0442",
    en: "+{0} coins"
  },
  "result.coinsX2": {
    ru: "+{0} \u043C\u043E\u043D\u0435\u0442 (\xD72)",
    en: "+{0} coins (\xD72)"
  },
  "hero.next": {
    ru: "\u0421\u041B\u0415\u0414\u0423\u042E\u0429\u0418\u0419 \u0413\u0415\u0420\u041E\u0419",
    en: "NEXT HERO"
  },
  "box.isReady": {
    ru: "\u043A\u043E\u0440\u043E\u0431\u043A\u0430 \u0433\u043E\u0442\u043E\u0432\u0430 \u2014 \u043D\u0430\u0436\u043C\u0438\u0442\u0435 \u043D\u0430 \u0433\u0435\u0440\u043E\u044F",
    en: "box ready \u2014 tap the hero"
  },
  "box.readyHere": {
    ru: "\u043C\u043E\u0436\u043D\u043E \u043E\u0442\u043A\u0440\u044B\u0432\u0430\u0442\u044C",
    en: "ready to open"
  },
  "box.toGo": {
    ru: "{0} / {1} \u043C\u043E\u043D\u0435\u0442",
    en: "{0} / {1} coins"
  },
  "box.openUp": {
    ru: "\u041E\u0422\u041A\u0420\u042B\u0422\u042C \u041A\u041E\u0420\u041E\u0411\u041A\u0423",
    en: "OPEN THE BOX"
  },
  "box.shortage": {
    ru: "\u0415\u0429\u0401 {0}",
    en: "{0} MORE"
  },
  "box.allCollected": {
    ru: "\u0412\u0421\u0401 \u0421\u041E\u0411\u0420\u0410\u041D\u041E",
    en: "ALL COLLECTED"
  },
  "heroes.allCollected": {
    ru: "\u0432\u0441\u0435 \u0433\u0435\u0440\u043E\u0438 \u0441\u043E\u0431\u0440\u0430\u043D\u044B",
    en: "all heroes collected"
  },
  collection: {
    ru: "\u041A\u041E\u041B\u041B\u0415\u041A\u0426\u0418\u042F",
    en: "COLLECTION"
  },
  "skin.locked": {
    ru: "\u0413\u0415\u0420\u041E\u0419 \u0417\u0410\u041A\u0420\u042B\u0422",
    en: "HERO IS LOCKED"
  },
  "skin.locked.line": {
    ru: "\u0421\u043E\u0431\u0438\u0440\u0430\u0439\u0442\u0435 {0} \u0432 \u0437\u0430\u0431\u0435\u0433\u0430\u0445 \u0438 \u0438\u0441\u043F\u044B\u0442\u0430\u043D\u0438\u044F\u0445.",
    en: "Collect {0} in chases and challenges."
  },
  "skin.title": {
    ru: "\u0413\u0415\u0420\u041E\u0418",
    en: "HEROES"
  },
  "skins.title": {
    ru: "\u0421\u041A\u0418\u041D\u042B",
    en: "SKINS"
  },
  "skins.locations": {
    ru: "\u041B\u041E\u041A\u0410\u0426\u0418\u0418",
    en: "LOCATIONS"
  },
  "party.title": {
    ru: "\u0413\u043E\u043D\u043A\u0430 \u0441 \u0434\u0440\u0443\u0437\u044C\u044F\u043C\u0438",
    en: "Race with friends"
  },
  "party.name": {
    ru: "\u0418\u043C\u044F",
    en: "Name"
  },
  "party.namePlaceholder": {
    ru: "\u0418\u0433\u0440\u043E\u043A",
    en: "Player"
  },
  "party.nameBad": {
    ru: "\u0418\u043C\u044F \u043D\u0435 \u043F\u043E\u0434\u0445\u043E\u0434\u0438\u0442",
    en: "This name is not allowed"
  },
  "party.heroes": {
    ru: "\u0412\u044B\u0431\u0435\u0440\u0438\u0442\u0435 \u0433\u0435\u0440\u043E\u044F",
    en: "Choose your hero"
  },
  "party.create": {
    ru: "\u0421\u043E\u0437\u0434\u0430\u0442\u044C",
    en: "Create"
  },
  "party.codeTitle": {
    ru: "\u0412\u0445\u043E\u0434 \u043F\u043E \u043A\u043E\u0434\u0443",
    en: "Join by code"
  },
  "party.codeText": {
    ru: "\u041F\u043E\u043F\u0440\u043E\u0441\u0438\u0442\u0435 \u0443 \u0434\u0440\u0443\u0433\u0430 \u043A\u043E\u0434 \u043A\u043E\u043C\u043D\u0430\u0442\u044B",
    en: "Ask your friend for the room code"
  },
  "party.codePlaceholder": {
    ru: "\u041A\u043E\u0434 \u043A\u043E\u043C\u043D\u0430\u0442\u044B",
    en: "Room code"
  },
  "party.codeMissing": {
    ru: "\u041A\u043E\u043C\u043D\u0430\u0442\u044B \u0441 \u0442\u0430\u043A\u0438\u043C \u043A\u043E\u0434\u043E\u043C \u043D\u0435\u0442",
    en: "No room with this code"
  },
  "party.ownRoom": {
    ru: "\u0412\u044B \u0443\u0436\u0435 \u0432 \u044D\u0442\u043E\u0439 \u043A\u043E\u043C\u043D\u0430\u0442\u0435",
    en: "You are already in this room"
  },
  "party.join": {
    ru: "\u0412\u043E\u0439\u0442\u0438",
    en: "Join"
  },
  "party.invite": {
    ru: "{0} \u0437\u043E\u0432\u0451\u0442 \u0432 \u0433\u043E\u043D\u043A\u0443",
    en: "{0} invites you to a race"
  },
  "party.inviteAnon": {
    ru: "\u0412\u0430\u0441 \u0437\u043E\u0432\u0443\u0442 \u0432 \u0433\u043E\u043D\u043A\u0443",
    en: "You are invited to a race"
  },
  "party.loading": {
    ru: "\u0417\u0430\u0433\u0440\u0443\u0437\u043A\u0430\u2026",
    en: "Loading\u2026"
  },
  "party.connecting": {
    ru: "\u041F\u043E\u0434\u043A\u043B\u044E\u0447\u0430\u0435\u043C\u0441\u044F\u2026",
    en: "Connecting\u2026"
  },
  "party.cancel": {
    ru: "\u041E\u0442\u043C\u0435\u043D\u0430",
    en: "Cancel"
  },
  "party.serverDown": {
    ru: "\u0421\u0435\u0440\u0432\u0435\u0440 \u043A\u043E\u043C\u043D\u0430\u0442 \u043D\u0435\u0434\u043E\u0441\u0442\u0443\u043F\u0435\u043D",
    en: "Room server is unavailable"
  },
  "party.back": {
    ru: "\u041D\u0430\u0437\u0430\u0434",
    en: "Back"
  },
  "party.creating": {
    ru: "\u0421\u043E\u0437\u0434\u0430\u043D\u0438\u0435 \u043A\u043E\u043C\u043D\u0430\u0442\u044B",
    en: "Creating a room"
  },
  "party.joining": {
    ru: "\u041F\u043E\u0434\u043A\u043B\u044E\u0447\u0430\u0435\u043C\u0441\u044F \u043A \u043A\u043E\u043C\u043D\u0430\u0442\u0435",
    en: "Joining the room"
  },
  "party.room": {
    ru: "\u041A\u043E\u043C\u043D\u0430\u0442\u0430 {0}",
    en: "Room {0}"
  },
  "party.exit": {
    ru: "\u0412\u044B\u0439\u0442\u0438",
    en: "Exit"
  },
  "party.openSlot": {
    ru: "\u0421\u0432\u043E\u0431\u043E\u0434\u043D\u043E",
    en: "Open slot"
  },
  "party.isReady": {
    ru: "\u0413\u043E\u0442\u043E\u0432",
    en: "Ready"
  },
  "party.isWaiting": {
    ru: "\u0416\u0434\u0451\u0442",
    en: "Waiting"
  },
  "party.host": {
    ru: "\u0425\u043E\u0441\u0442",
    en: "Host"
  },
  "party.trophies": {
    ru: "\u041A\u0443\u0431\u043A\u043E\u0432: {0}",
    en: "Trophies: {0}"
  },
  "party.kickLabel": {
    ru: "\u0423\u0431\u0440\u0430\u0442\u044C \u0438\u0437 \u043A\u043E\u043C\u043D\u0430\u0442\u044B: {0}",
    en: "Remove from the room: {0}"
  },
  "party.kickTitle": {
    ru: "\u0423\u0431\u0440\u0430\u0442\u044C \u0438\u0437 \u043A\u043E\u043C\u043D\u0430\u0442\u044B?",
    en: "Remove from the room?"
  },
  "party.kickText": {
    ru: "{0} \u0441\u043C\u043E\u0436\u0435\u0442 \u0432\u0435\u0440\u043D\u0443\u0442\u044C\u0441\u044F \u043F\u043E \u0441\u0441\u044B\u043B\u043A\u0435",
    en: "{0} can come back via the link"
  },
  "party.kickYes": {
    ru: "\u0423\u0431\u0440\u0430\u0442\u044C",
    en: "Remove"
  },
  "party.report": {
    ru: "\u041F\u043E\u0436\u0430\u043B\u043E\u0432\u0430\u0442\u044C\u0441\u044F",
    en: "Report"
  },
  "party.reportTitle": {
    ru: "\u041F\u043E\u0436\u0430\u043B\u043E\u0432\u0430\u0442\u044C\u0441\u044F \u043D\u0430 \u0438\u043C\u044F?",
    en: "Report this name?"
  },
  "party.reportText": {
    ru: "\u041E\u0442\u043A\u0440\u043E\u0435\u0442\u0441\u044F \u043F\u043E\u0434\u0434\u0435\u0440\u0436\u043A\u0430: \u043D\u0430\u043F\u0438\u0448\u0438\u0442\u0435, \u0447\u0442\u043E \u043D\u0435 \u0442\u0430\u043A \u0441 \u0438\u043C\u0435\u043D\u0435\u043C {0}",
    en: "Support will open: tell us what is wrong with the name {0}"
  },
  "party.reportName": {
    ru: "\u041F\u043E\u0436\u0430\u043B\u043E\u0432\u0430\u0442\u044C\u0441\u044F \u043D\u0430 \u0438\u043C\u044F {0}",
    en: "Report the name {0}"
  },
  "party.winsToTrophy": {
    ru: "\u041F\u043E\u0431\u0435\u0434 \u0434\u043E \u043A\u0443\u0431\u043A\u0430",
    en: "Wins for the trophy"
  },
  "party.codeLabel": {
    ru: "\u041A\u043E\u0434 \u043A\u043E\u043C\u043D\u0430\u0442\u044B",
    en: "Room code"
  },
  "party.inviteButton": {
    ru: "\u041F\u043E\u0437\u0432\u0430\u0442\u044C",
    en: "Invite"
  },
  "party.copyLink": {
    ru: "\u0421\u043A\u043E\u043F\u0438\u0440\u043E\u0432\u0430\u0442\u044C \u0441\u0441\u044B\u043B\u043A\u0443",
    en: "Copy the link"
  },
  "party.copyCode": {
    ru: "\u0421\u043A\u043E\u043F\u0438\u0440\u043E\u0432\u0430\u0442\u044C \u043A\u043E\u0434",
    en: "Copy the code"
  },
  "party.codeCopied": {
    ru: "\u041A\u043E\u0434 \u0441\u043A\u043E\u043F\u0438\u0440\u043E\u0432\u0430\u043D",
    en: "Code copied"
  },
  "party.linkCopied": {
    ru: "\u0421\u0441\u044B\u043B\u043A\u0430 \u0441\u043A\u043E\u043F\u0438\u0440\u043E\u0432\u0430\u043D\u0430",
    en: "Link copied"
  },
  "party.ctaReady": {
    ru: "\u0413\u043E\u0442\u043E\u0432",
    en: "Ready"
  },
  "party.ctaUnready": {
    ru: "\u041D\u0435 \u0433\u043E\u0442\u043E\u0432",
    en: "Not ready"
  },
  "party.ctaPlay": {
    ru: "\u0418\u0433\u0440\u0430\u0442\u044C",
    en: "Play"
  },
  "party.waitPlayers": {
    ru: "\u0416\u0434\u0451\u043C \u0438\u0433\u0440\u043E\u043A\u043E\u0432",
    en: "Waiting for players"
  },
  "party.roomHint": {
    ru: "\u041F\u0440\u0438\u0433\u043B\u0430\u0441\u0438\u0442\u0435 \u043E\u0442 1 \u0434\u043E 3 \u0434\u0440\u0443\u0437\u0435\u0439 \u0432 \u0433\u043E\u043D\u043A\u0443",
    en: "Invite 1 to 3 friends to the race"
  },
  "party.statusStarting": {
    ru: "\u0412\u0441\u0435 \u0433\u043E\u0442\u043E\u0432\u044B \u2014 \u0433\u043E\u0442\u043E\u0432\u0438\u043C \u0441\u0442\u0430\u0440\u0442",
    en: "Everyone is ready \u2014 preparing the start"
  },
  "party.statusAllReady": {
    ru: "\u0412\u0441\u0435 \u0433\u043E\u0442\u043E\u0432\u044B",
    en: "Everyone is ready"
  },
  "party.statusWaitGuests": {
    ru: "\u0416\u0434\u0451\u043C, \u043F\u043E\u043A\u0430 \u0433\u043E\u0441\u0442\u0438 \u043D\u0430\u0436\u043C\u0443\u0442 \xAB\u0413\u043E\u0442\u043E\u0432\xBB",
    en: "Waiting for guests to press \u201CReady\u201D"
  },
  "party.statusWaitHost": {
    ru: "\u0416\u0434\u0451\u043C, \u043F\u043E\u043A\u0430 \u0445\u043E\u0441\u0442 \u043D\u0430\u0447\u043D\u0451\u0442",
    en: "Waiting for the host to start"
  },
  "party.raceNo": {
    ru: "\u0417\u0430\u0431\u0435\u0433 {0}",
    en: "Race {0}"
  },
  "party.seriesWinner": {
    ru: "\u041F\u043E\u0431\u0435\u0434\u0438\u0442\u0435\u043B\u044C \u0441\u0435\u0440\u0438\u0438",
    en: "Series winner"
  },
  "party.winsOf": {
    ru: "\u041F\u043E\u0431\u0435\u0434: {0} \u0438\u0437 {1}",
    en: "{0} of {1} wins"
  },
  "party.trophyFor": {
    ru: "\u041A\u0443\u0431\u043E\u043A \u0437\u0430 {0} \u043F\u043E\u0431\u0435\u0434\u044B",
    en: "Trophy for {0} wins"
  },
  "party.trophyForOne": {
    ru: "\u041A\u0443\u0431\u043E\u043A \u0437\u0430 {0} \u043F\u043E\u0431\u0435\u0434\u0443",
    en: "Trophy for {0} win"
  },
  "party.noFinish": {
    ru: "\u041D\u0438\u043A\u0442\u043E \u043D\u0435 \u0444\u0438\u043D\u0438\u0448\u0438\u0440\u043E\u0432\u0430\u043B",
    en: "Nobody finished"
  },
  "party.nextRace": {
    ru: "\u0421\u043B\u0435\u0434\u0443\u044E\u0449\u0438\u0439 \u0437\u0430\u0431\u0435\u0433",
    en: "Next race"
  },
  "party.toRoom": {
    ru: "\u0412 \u043A\u043E\u043C\u043D\u0430\u0442\u0443",
    en: "Back to room"
  },
  "party.continue": {
    ru: "\u0414\u0430\u043B\u044C\u0448\u0435",
    en: "Continue"
  },
  "party.loadingWord": {
    ru: "\u0417\u0430\u0433\u0440\u0443\u0437\u043A\u0430",
    en: "Loading"
  },
  "party.loaded": {
    ru: "\u0417\u0430\u0433\u0440\u0443\u0436\u0435\u043D\u043E",
    en: "Loaded"
  },
  "party.preparingStart": {
    ru: "\u0413\u043E\u0442\u043E\u0432\u0438\u043C \u0441\u0442\u0430\u0440\u0442",
    en: "Preparing the start"
  },
  "party.go": {
    ru: "\u0421\u0442\u0430\u0440\u0442!",
    en: "Start!"
  },
  "party.goalRace": {
    ru: "\u041F\u0435\u0440\u0432\u044B\u043C \u043A \u0444\u0438\u043D\u0438\u0448\u0443",
    en: "First to the finish"
  },
  "party.winner": {
    ru: "\u041F\u043E\u0431\u0435\u0434\u0438\u0442\u0435\u043B\u044C",
    en: "Winner"
  },
  "party.winnersFirst": {
    ru: "\u041F\u0435\u0440\u0432\u044B\u0435 \u043D\u0430 \u0444\u0438\u043D\u0438\u0448\u0435",
    en: "First at the finish"
  },
  "party.goalDoorIn": {
    ru: "\u0414\u0432\u0435\u0440\u044C \u0437\u0430\u043A\u0440\u043E\u0435\u0442\u0441\u044F \u0447\u0435\u0440\u0435\u0437 {0}",
    en: "The door closes in {0}"
  },
  "party.goalDoorClosed": {
    ru: "\u0414\u0432\u0435\u0440\u044C \u0437\u0430\u043A\u0440\u044B\u0442\u0430",
    en: "The door is closed"
  },
  "party.goalLate": {
    ru: "\u041E\u043F\u043E\u0437\u0434\u0430\u043B\u0438: \u0434\u0432\u0435\u0440\u044C \u0437\u0430\u043A\u0440\u044B\u0442\u0430",
    en: "Too late: the door is closed"
  },
  "party.goalWaitRivals": {
    ru: "\u0416\u0434\u0451\u043C \u0441\u043E\u043F\u0435\u0440\u043D\u0438\u043A\u043E\u0432",
    en: "Waiting for rivals"
  },
  "party.goalWaitResult": {
    ru: "\u0416\u0434\u0451\u043C \u0438\u0442\u043E\u0433",
    en: "Waiting for the result"
  },
  "party.goalConfirm": {
    ru: "\u041F\u043E\u0434\u0442\u0432\u0435\u0440\u0436\u0434\u0430\u0435\u043C \u0444\u0438\u043D\u0438\u0448",
    en: "Confirming the finish"
  },
  "party.goalUnconfirmed": {
    ru: "\u0424\u0438\u043D\u0438\u0448 \u043D\u0435 \u043F\u043E\u0434\u0442\u0432\u0435\u0440\u0436\u0434\u0451\u043D",
    en: "Finish not confirmed"
  },
  "party.goalRecover": {
    ru: "\u0412\u043E\u0441\u0441\u0442\u0430\u043D\u0430\u0432\u043B\u0438\u0432\u0430\u0435\u043C \u0433\u043E\u043D\u043A\u0443",
    en: "Restoring the race"
  },
  "party.goalFinish": {
    ru: "\u0424\u0438\u043D\u0438\u0448!",
    en: "Finish!"
  },
  "party.goalWin": {
    ru: "\u041F\u043E\u0431\u0435\u0434\u0430!",
    en: "Victory!"
  },
  "party.goalRivalsGone": {
    ru: "\u0421\u043E\u043F\u0435\u0440\u043D\u0438\u043A\u0438 \u0432\u044B\u0448\u043B\u0438",
    en: "Rivals left"
  },
  "party.time": {
    ru: "\u0412\u0440\u0435\u043C\u044F",
    en: "Time"
  },
  "party.score": {
    ru: "\u0421\u0447\u0451\u0442 \u0441\u0435\u0440\u0438\u0438",
    en: "Series score"
  },
  "party.scoreChip": {
    ru: "{0}: {1} / {2}",
    en: "{0}: {1} / {2}"
  },
  "party.trackStrip": {
    ru: "\u0422\u0440\u0430\u0441\u0441\u0430",
    en: "Track"
  },
  "party.rivalLeft": {
    ru: "{0} \u0441\u043B\u0435\u0432\u0430",
    en: "{0} on the left"
  },
  "party.rivalRight": {
    ru: "{0} \u0441\u043F\u0440\u0430\u0432\u0430",
    en: "{0} on the right"
  },
  "party.rivalUp": {
    ru: "{0} \u0432\u044B\u0448\u0435",
    en: "{0} above"
  },
  "party.rivalDown": {
    ru: "{0} \u043D\u0438\u0436\u0435",
    en: "{0} below"
  },
  "party.rivalNear": {
    ru: "{0} \u0440\u044F\u0434\u043E\u043C",
    en: "{0} is close"
  },
  "party.rivalsNear": {
    ru: "\u0421\u043E\u043F\u0435\u0440\u043D\u0438\u043A\u043E\u0432 \u0440\u044F\u0434\u043E\u043C: {0}",
    en: "Rivals close: {0}"
  },
  "party.leaveTitle": {
    ru: "\u0412\u044B\u0439\u0442\u0438 \u0438\u0437 \u0441\u0435\u0440\u0438\u0438?",
    en: "Leave the series?"
  },
  "party.leaveText": {
    ru: "\u0417\u0430\u0431\u0435\u0433 \u043F\u0440\u043E\u0434\u043E\u043B\u0436\u0438\u0442\u0441\u044F \u0431\u0435\u0437 \u0432\u0430\u0441",
    en: "The race goes on without you"
  },
  "party.leave": {
    ru: "\u0412\u044B\u0439\u0442\u0438",
    en: "Leave"
  },
  "party.stay": {
    ru: "\u041E\u0441\u0442\u0430\u0442\u044C\u0441\u044F",
    en: "Stay"
  },
  "party.toastFinished": {
    ru: "{0} \u0443\u0436\u0435 \u043D\u0430 \u0444\u0438\u043D\u0438\u0448\u0435",
    en: "{0} has finished"
  },
  "party.toastGone": {
    ru: "{0} \u043F\u043E\u043A\u0438\u0434\u0430\u0435\u0442 \u0438\u0433\u0440\u0443",
    en: "{0} left the game"
  },
  "party.toastBack": {
    ru: "{0} \u0441\u043D\u043E\u0432\u0430 \u0432 \u0438\u0433\u0440\u0435",
    en: "{0} is back"
  },
  "party.toastRestored": {
    ru: "\u0413\u043E\u043D\u043A\u0430 \u0432\u043E\u0441\u0441\u0442\u0430\u043D\u043E\u0432\u043B\u0435\u043D\u0430",
    en: "Race restored"
  },
  "party.toastLate": {
    ru: "{0} \u043E\u043F\u043E\u0437\u0434\u0430\u043B \u0443 \u0434\u0432\u0435\u0440\u0438",
    en: "{0} was too late for the door"
  },
  "party.lostTitle": {
    ru: "\u0421\u0432\u044F\u0437\u044C \u043F\u043E\u0442\u0435\u0440\u044F\u043D\u0430",
    en: "Connection lost"
  },
  "party.lostText": {
    ru: "\u041F\u0440\u043E\u0432\u0435\u0440\u044C\u0442\u0435 \u0438\u043D\u0442\u0435\u0440\u043D\u0435\u0442 \u0438 \u0432\u0435\u0440\u043D\u0438\u0442\u0435\u0441\u044C \u0432 \u043A\u043E\u043C\u043D\u0430\u0442\u0443",
    en: "Check your connection and return to the room"
  },
  "party.desyncTitle": {
    ru: "\u0417\u0430\u0431\u0435\u0433 \u043F\u0440\u0435\u0440\u0432\u0430\u043D",
    en: "Race interrupted"
  },
  "party.desyncText": {
    ru: "\u0412\u0435\u0440\u043D\u0438\u0442\u0435\u0441\u044C \u0432 \u043A\u043E\u043C\u043D\u0430\u0442\u0443 \u0438 \u043D\u0430\u0447\u043D\u0438\u0442\u0435 \u0437\u0430\u043D\u043E\u0432\u043E",
    en: "Return to the room and start again"
  },
  "party.unavailableTitle": {
    ru: "\u041A\u043E\u043C\u043D\u0430\u0442\u0430 \u043D\u0435\u0434\u043E\u0441\u0442\u0443\u043F\u043D\u0430",
    en: "Room unavailable"
  },
  "party.busyTitle": {
    ru: "\u0414\u0440\u0443\u0437\u044C\u044F \u0434\u043E\u0438\u0433\u0440\u044B\u0432\u0430\u044E\u0442 \u0441\u0435\u0440\u0438\u044E",
    en: "Friends are finishing a series"
  },
  "party.busyText": {
    ru: "\u0412\u044B \u0432\u043E\u0439\u0434\u0451\u0442\u0435 \u0441\u0430\u043C\u0438, \u043A\u043E\u0433\u0434\u0430 \u043E\u043D\u0430 \u0437\u0430\u043A\u043E\u043D\u0447\u0438\u0442\u0441\u044F",
    en: "You will join automatically when it ends"
  },
  "party.cancelledTitle": {
    ru: "\u0421\u0442\u0430\u0440\u0442 \u043E\u0442\u043C\u0435\u043D\u0451\u043D",
    en: "Start cancelled"
  },
  "party.cancelledText": {
    ru: "\u041F\u043E\u043F\u0440\u043E\u0431\u0443\u0439\u0442\u0435 \u0435\u0449\u0451 \u0440\u0430\u0437",
    en: "Try again"
  },
  "party.unconfirmedTitle": {
    ru: "\u0424\u0438\u043D\u0438\u0448 \u043D\u0435 \u0437\u0430\u0441\u0447\u0438\u0442\u0430\u043D",
    en: "Finish not counted"
  },
  "party.unconfirmedText": {
    ru: "\u0414\u043E\u0436\u0434\u0438\u0442\u0435\u0441\u044C \u0438\u0442\u043E\u0433\u0430 \u0437\u0430\u0431\u0435\u0433\u0430",
    en: "Wait for the race result"
  },
  "party.kickedTitle": {
    ru: "\u0412\u0430\u0441 \u0443\u0431\u0440\u0430\u043B\u0438 \u0438\u0437 \u043A\u043E\u043C\u043D\u0430\u0442\u044B",
    en: "You were removed from the room"
  },
  "party.actWait": {
    ru: "\u0416\u0434\u0430\u0442\u044C \u0438\u0442\u043E\u0433",
    en: "Wait for the result"
  },
  "party.actOk": {
    ru: "\u041F\u043E\u043D\u044F\u0442\u043D\u043E",
    en: "OK"
  },
  "party.actRetry": {
    ru: "\u041F\u043E\u0432\u0442\u043E\u0440\u0438\u0442\u044C",
    en: "Try again"
  },
  "party.reasonNotLoaded": {
    ru: "\u041D\u0435 \u0432\u0441\u0435 \u0443\u0447\u0430\u0441\u0442\u043D\u0438\u043A\u0438 \u0437\u0430\u0433\u0440\u0443\u0437\u0438\u043B\u0438 \u0442\u0440\u0430\u0441\u0441\u0443",
    en: "Not everyone has loaded the track"
  },
  "party.reasonLeftEarly": {
    ru: "\u0423\u0447\u0430\u0441\u0442\u043D\u0438\u043A \u0432\u044B\u0448\u0435\u043B \u0434\u043E \u0441\u0442\u0430\u0440\u0442\u0430",
    en: "A player left before the start"
  },
  "party.reasonFull": {
    ru: "\u041A\u043E\u043C\u043D\u0430\u0442\u0430 \u043F\u043E\u043B\u043D\u0430. \u0412\u044B\u0431\u0435\u0440\u0438\u0442\u0435 \u0434\u0440\u0443\u0433\u0443\u044E \u043A\u043E\u043C\u043D\u0430\u0442\u0443 \u0438\u043B\u0438 \u0441\u043E\u0437\u0434\u0430\u0439\u0442\u0435 \u0441\u0432\u043E\u044E.",
    en: "The room is full. Choose another room or create your own."
  },
  "party.reasonStarted": {
    ru: "\u0413\u043E\u043D\u043A\u0430 \u0443\u0436\u0435 \u043D\u0430\u0447\u0430\u043B\u0430\u0441\u044C. \u0414\u043E\u0436\u0434\u0438\u0442\u0435\u0441\u044C \u043D\u043E\u0432\u043E\u0433\u043E \u0441\u0431\u043E\u0440\u0430 \u0438\u0433\u0440\u043E\u043A\u043E\u0432 \u0438\u043B\u0438 \u0432\u044B\u0431\u0435\u0440\u0438\u0442\u0435 \u0434\u0440\u0443\u0433\u0443\u044E \u043A\u043E\u043C\u043D\u0430\u0442\u0443.",
    en: "The race has already started. Wait for the next round-up of players or choose another room."
  },
  "party.reasonBusy": {
    ru: "\u0414\u0440\u0443\u0437\u044C\u044F \u0434\u043E\u0438\u0433\u0440\u044B\u0432\u0430\u044E\u0442 \u0441\u0435\u0440\u0438\u044E. \u0412\u044B \u0432\u043E\u0439\u0434\u0451\u0442\u0435, \u043A\u0430\u043A \u0442\u043E\u043B\u044C\u043A\u043E \u043E\u043D\u0438 \u0432\u0435\u0440\u043D\u0443\u0442\u0441\u044F \u0432 \u043A\u043E\u043C\u043D\u0430\u0442\u0443.",
    en: "Your friends are finishing a series. You will join as soon as they return to the room."
  },
  "party.reasonTrack": {
    ru: "\u042D\u0442\u0430 \u0442\u0440\u0430\u0441\u0441\u0430 \u043D\u0435 \u043F\u043E\u0434\u0445\u043E\u0434\u0438\u0442 \u0434\u043B\u044F \u0433\u043E\u043D\u043A\u0438",
    en: "This track is not available for the race"
  },
  "party.reasonPickTrack": {
    ru: "\u0412\u044B\u0431\u0435\u0440\u0438\u0442\u0435 \u0434\u0440\u0443\u0433\u0443\u044E \u0442\u0440\u0430\u0441\u0441\u0443",
    en: "Choose another track"
  },
  "party.reasonReload": {
    ru: "\u041E\u0431\u043D\u043E\u0432\u0438\u0442\u0435 \u0441\u0442\u0440\u0430\u043D\u0438\u0446\u0443",
    en: "Reload the page"
  },
  "party.updateTitle": {
    ru: "\u041E\u0431\u043D\u043E\u0432\u0438\u0442\u0435 \u0438\u0433\u0440\u0443",
    en: "Update the game"
  },
  "party.updateText": {
    ru: "\u0412\u044B\u0448\u043B\u0430 \u043D\u043E\u0432\u0430\u044F \u0432\u0435\u0440\u0441\u0438\u044F \u0438\u0433\u0440\u044B. \u041E\u0431\u043D\u043E\u0432\u0438\u0442\u0435 \u0441\u0442\u0440\u0430\u043D\u0438\u0446\u0443, \u0447\u0442\u043E\u0431\u044B \u0438\u0433\u0440\u0430\u0442\u044C \u0441 \u0434\u0440\u0443\u0437\u044C\u044F\u043C\u0438.",
    en: "A new version of the game is out. Reload the page to play with friends."
  },
  "party.otherVersionTitle": {
    ru: "\u0414\u0440\u0443\u0433 \u0438\u0433\u0440\u0430\u0435\u0442 \u043D\u0430 \u0434\u0440\u0443\u0433\u043E\u0439 \u0432\u0435\u0440\u0441\u0438\u0438 \u0438\u0433\u0440\u044B",
    en: "Your friend is on another version of the game"
  },
  "party.otherVersionText": {
    ru: "\u041E\u0431\u043D\u043E\u0432\u0438\u0442\u0435 \u0441\u0442\u0440\u0430\u043D\u0438\u0446\u0443. \u0415\u0441\u043B\u0438 \u043D\u0435 \u043F\u043E\u043C\u043E\u0436\u0435\u0442, \u043F\u0443\u0441\u0442\u044C \u0434\u0440\u0443\u0433 \u0442\u043E\u0436\u0435 \u043E\u0431\u043D\u043E\u0432\u0438\u0442 \u0438\u0433\u0440\u0443.",
    en: "Reload the page. If that does not help, ask your friend to update the game too."
  },
  "party.actReload": {
    ru: "\u041E\u0431\u043D\u043E\u0432\u0438\u0442\u044C",
    en: "Reload"
  },
  "party.reasonOrigin": {
    ru: "\u0412\u0445\u043E\u0434 \u0441 \u044D\u0442\u043E\u0433\u043E \u0430\u0434\u0440\u0435\u0441\u0430 \u0437\u0430\u043A\u0440\u044B\u0442",
    en: "Joining from this address is closed"
  },
  "party.reasonInsecure": {
    ru: "\u041E\u0442\u043A\u0440\u043E\u0439\u0442\u0435 \u0438\u0433\u0440\u0443 \u043F\u043E \u0430\u0434\u0440\u0435\u0441\u0443 https://, \u0447\u0442\u043E\u0431\u044B \u0438\u0433\u0440\u0430\u0442\u044C \u0441 \u0434\u0440\u0443\u0437\u044C\u044F\u043C\u0438",
    en: "Open the game over https:// to play with friends"
  },
  "party.returning": {
    ru: "\u0412\u043E\u0437\u0432\u0440\u0430\u0449\u0430\u0435\u043C\u0441\u044F \u0432 \u043A\u043E\u043C\u043D\u0430\u0442\u0443\u2026",
    en: "Returning to the room\u2026"
  },
  "party.startCancelled": {
    ru: "\u0421\u0442\u0430\u0440\u0442 \u043E\u0442\u043C\u0435\u043D\u0451\u043D. \u041F\u043E\u043F\u0440\u043E\u0431\u0443\u0439\u0442\u0435 \u0435\u0449\u0451 \u0440\u0430\u0437",
    en: "Start cancelled. Try again"
  },
  "party.seriesStopped": {
    ru: "\u0421\u0435\u0440\u0438\u044F \u043F\u0440\u0435\u0440\u0432\u0430\u043D\u0430",
    en: "The series was stopped"
  },
  "party.seriesLeft": {
    ru: "\u0421\u0435\u0440\u0438\u044F \u043F\u0440\u0435\u0440\u0432\u0430\u043D\u0430: \u0441\u043E\u043F\u0435\u0440\u043D\u0438\u043A \u0432\u044B\u0448\u0435\u043B",
    en: "The series was stopped: a rival left"
  },
  "party.seriesIdle": {
    ru: "\u0421\u0435\u0440\u0438\u044F \u043F\u0440\u0435\u0440\u0432\u0430\u043D\u0430: 30 \u0441\u0435\u043A\u0443\u043D\u0434 \u043D\u0438\u043A\u0442\u043E \u043D\u0435 \u0431\u0435\u0436\u0430\u043B",
    en: "The series was stopped: nobody ran for 30 seconds"
  },
  "party.shareTitle": {
    ru: "Vector \u2014 \u0433\u043E\u043D\u043A\u0430 \u0441 \u0434\u0440\u0443\u0437\u044C\u044F\u043C\u0438",
    en: "Vector \u2014 race with friends"
  },
  "party.shareText": {
    ru: "\u0411\u0435\u0436\u0438\u043C \u043D\u0430\u043F\u0435\u0440\u0435\u0433\u043E\u043D\u043A\u0438 \u0432 Vector! \u0417\u0430\u0445\u043E\u0434\u0438\u0442\u0435 \u0432 \u043C\u043E\u044E \u043A\u043E\u043C\u043D\u0430\u0442\u0443 {0}",
    en: "Let\u2019s race in Vector! Join my room {0}"
  },
  "party.waitNetwork": {
    ru: "\u0436\u0434\u0451\u043C \u0441\u0435\u0442\u044C\u2026",
    en: "waiting for the network\u2026"
  },
  "showcase.title": {
    ru: "\u0412\u0438\u0442\u0440\u0438\u043D\u0430",
    en: "Showcase"
  },
  "showcase.byNumberLead": {
    ru: "\u0423\u0440\u043E\u0432\u0435\u043D\u044C",
    en: "Level"
  },
  "showcase.byNumberMain": {
    ru: "\u043F\u043E \u043D\u043E\u043C\u0435\u0440\u0443",
    en: "by number"
  },
  "showcase.byNumberCopy": {
    ru: "\u0423 \u043A\u0430\u0436\u0434\u043E\u0433\u043E \u0443\u0440\u043E\u0432\u043D\u044F \u0435\u0441\u0442\u044C \u043D\u043E\u043C\u0435\u0440. \u041F\u043E\u043B\u0443\u0447\u0438\u043B\u0438 \u0435\u0433\u043E \u043E\u0442 \u0434\u0440\u0443\u0433\u0430? \u0412\u0432\u0435\u0434\u0438\u0442\u0435 \u0435\u0433\u043E.",
    en: "Every level has a number. Got one from a friend? Type it in."
  },
  "showcase.numberPlaceholder": {
    ru: "\u041D\u043E\u043C\u0435\u0440 \u0443\u0440\u043E\u0432\u043D\u044F",
    en: "Level number"
  },
  "showcase.find": {
    ru: "\u041D\u0430\u0439\u0442\u0438",
    en: "Find"
  },
  "showcase.numberEmpty": {
    ru: "\u0412\u0432\u0435\u0434\u0438\u0442\u0435 \u043D\u043E\u043C\u0435\u0440 \u0443\u0440\u043E\u0432\u043D\u044F.",
    en: "Type a level number."
  },
  "showcase.numberFormat": {
    ru: "\u041D\u043E\u043C\u0435\u0440 \u0443\u0440\u043E\u0432\u043D\u044F \u2014 \u043F\u044F\u0442\u044C \u0438\u043B\u0438 \u0448\u0435\u0441\u0442\u044C \u0446\u0438\u0444\u0440, \u043D\u0430\u043F\u0440\u0438\u043C\u0435\u0440 50042.",
    en: "A level number is five or six digits, like 50042."
  },
  "showcase.numberRange": {
    ru: "\u041D\u043E\u043C\u0435\u0440\u0430 \u0443\u0440\u043E\u0432\u043D\u0435\u0439 \u0438\u0433\u0440\u043E\u043A\u043E\u0432 \u043D\u0430\u0447\u0438\u043D\u0430\u044E\u0442\u0441\u044F \u0441 {0}.",
    en: "Player level numbers start at {0}."
  },
  "showcase.unknown": {
    ru: "\u0423\u0440\u043E\u0432\u043D\u044F \u2116 {0} \u043D\u0435\u0442.",
    en: "There is no level \u2116 {0}."
  },
  "showcase.unavailable": {
    ru: "\u0423\u0440\u043E\u0432\u0435\u043D\u044C \u2116 {0} \u043D\u0435\u0434\u043E\u0441\u0442\u0443\u043F\u0435\u043D.",
    en: "Level \u2116 {0} is unavailable."
  },
  "showcase.invalid": {
    ru: "\u0423\u0440\u043E\u0432\u0435\u043D\u044C \u2116 {0} \u043D\u0435 \u043E\u0442\u043A\u0440\u044B\u0432\u0430\u0435\u0442\u0441\u044F.",
    en: "Level \u2116 {0} cannot be opened."
  },
  "showcase.offline": {
    ru: "\u041D\u0435\u0442 \u0441\u0432\u044F\u0437\u0438 \u0441 \u0441\u0435\u0440\u0432\u0435\u0440\u043E\u043C. \u041F\u043E\u043F\u0440\u043E\u0431\u0443\u0439\u0442\u0435 \u0435\u0449\u0451 \u0440\u0430\u0437.",
    en: "No connection to the server. Try again."
  },
  "showcase.offlineSay": {
    ru: "\u041D\u0435\u0442 \u0441\u0432\u044F\u0437\u0438",
    en: "No connection"
  },
  "showcase.listLead": {
    ru: "\u0423\u0440\u043E\u0432\u043D\u0438",
    en: "Player"
  },
  "showcase.listMain": {
    ru: "\u0438\u0433\u0440\u043E\u043A\u043E\u0432",
    en: "levels"
  },
  "showcase.tabNew": {
    ru: "\u041D\u043E\u0432\u043E\u0435",
    en: "New"
  },
  "showcase.tabPopular": {
    ru: "\u041F\u043E\u043F\u0443\u043B\u044F\u0440\u043D\u043E\u0435",
    en: "Popular"
  },
  "showcase.more": {
    ru: "\u0415\u0449\u0451",
    en: "More"
  },
  "showcase.found": {
    ru: "\u0423\u0440\u043E\u0432\u0435\u043D\u044C \u2116 {0}",
    en: "Level \u2116 {0}"
  },
  "showcase.clear": {
    ru: "\u0421\u0431\u0440\u043E\u0441\u0438\u0442\u044C \u043F\u043E\u0438\u0441\u043A",
    en: "Clear search"
  },
  "showcase.emptyNew": {
    ru: "\u041F\u043E\u043A\u0430 \u043F\u0443\u0441\u0442\u043E",
    en: "Nothing here yet"
  },
  "showcase.emptyNewWhy": {
    ru: "\u041E\u043F\u0443\u0431\u043B\u0438\u043A\u043E\u0432\u0430\u043D\u043D\u044B\u0445 \u0443\u0440\u043E\u0432\u043D\u0435\u0439 \u0435\u0449\u0451 \u043D\u0435\u0442.",
    en: "No level has been published yet."
  },
  "showcase.emptyPopular": {
    ru: "\u041C\u0430\u043B\u043E \u043F\u0440\u043E\u0445\u043E\u0436\u0434\u0435\u043D\u0438\u0439",
    en: "Not enough plays yet"
  },
  "showcase.emptyPopularWhy": {
    ru: "\u0421\u044E\u0434\u0430 \u0435\u0449\u0451 \u043D\u0435 \u043F\u043E\u043F\u0430\u043B \u043D\u0438 \u043E\u0434\u0438\u043D \u0443\u0440\u043E\u0432\u0435\u043D\u044C: \u043D\u0443\u0436\u043D\u043E {0} \u0443\u043D\u0438\u043A\u0430\u043B\u044C\u043D\u044B\u0445 \u043F\u0440\u043E\u0445\u043E\u0436\u0434\u0435\u043D\u0438\u0439.",
    en: "No level has reached this tab yet: it takes {0} unique finishes."
  },
  "showcase.seeNew": {
    ru: "\u0421\u043C\u043E\u0442\u0440\u0435\u0442\u044C \u043D\u043E\u0432\u043E\u0435",
    en: "See new"
  },
  "showcase.retry": {
    ru: "\u041F\u043E\u0432\u0442\u043E\u0440\u0438\u0442\u044C",
    en: "Retry"
  },
  "showcase.play": {
    ru: "\u0418\u0433\u0440\u0430\u0442\u044C",
    en: "Play"
  },
  "showcase.playLevel": {
    ru: "\u0418\u0433\u0440\u0430\u0442\u044C: {0}",
    en: "Play {0}"
  },
  "showcase.finishes": {
    ru: "\u041F\u0440\u043E\u0445\u043E\u0436\u0434\u0435\u043D\u0438\u0439: {0}",
    en: "Finishes: {0}"
  },
  "showcase.share": {
    ru: "\u041F\u043E\u0434\u0435\u043B\u0438\u0442\u044C\u0441\u044F",
    en: "Share"
  },
  "showcase.shareTitle": {
    ru: "\u041F\u043E\u0434\u0435\u043B\u0438\u0442\u044C\u0441\u044F \u0443\u0440\u043E\u0432\u043D\u0435\u043C \u2116 {0}",
    en: "Share level \u2116 {0}"
  },
  "showcase.shareText": {
    ru: "Vector: \u0443\u0440\u043E\u0432\u0435\u043D\u044C \u2116 {0} \u2014 {1}",
    en: "Vector: level \u2116 {0} \u2014 {1}"
  },
  "showcase.copyLink": {
    ru: "\u0421\u043A\u043E\u043F\u0438\u0440\u043E\u0432\u0430\u0442\u044C \u0441\u0441\u044B\u043B\u043A\u0443",
    en: "Copy link"
  },
  "showcase.linkCopied": {
    ru: "\u0421\u0441\u044B\u043B\u043A\u0430 \u0441\u043A\u043E\u043F\u0438\u0440\u043E\u0432\u0430\u043D\u0430",
    en: "Link copied"
  },
  "showcase.copyFailed": {
    ru: "\u041D\u0435 \u0443\u0434\u0430\u043B\u043E\u0441\u044C \u0441\u043A\u043E\u043F\u0438\u0440\u043E\u0432\u0430\u0442\u044C",
    en: "Could not copy"
  },
  "showcase.shareX": {
    ru: "\u041F\u043E\u0434\u0435\u043B\u0438\u0442\u044C\u0441\u044F \u0432 X",
    en: "Share on X"
  },
  "showcase.shareTelegram": {
    ru: "\u041F\u043E\u0434\u0435\u043B\u0438\u0442\u044C\u0441\u044F \u0432 Telegram",
    en: "Share on Telegram"
  },
  "showcase.shareNote": {
    ru: "\u0412 TikTok, Instagram \u0438 YouTube \u0438\u0437 \u0431\u0440\u0430\u0443\u0437\u0435\u0440\u0430 \u043D\u0435 \u043F\u043E\u0434\u0435\u043B\u0438\u0442\u044C\u0441\u044F: \u0441\u043A\u043E\u043F\u0438\u0440\u0443\u0439\u0442\u0435 \u0441\u0441\u044B\u043B\u043A\u0443 \u0438 \u0432\u0441\u0442\u0430\u0432\u044C\u0442\u0435 \u0435\u0451 \u0432 \u043F\u0440\u0438\u043B\u043E\u0436\u0435\u043D\u0438\u0438.",
    en: "TikTok, Instagram and YouTube have no web sharing: copy the link and paste it in the app."
  },
  "showcase.report": {
    ru: "\u041F\u043E\u0436\u0430\u043B\u043E\u0432\u0430\u0442\u044C\u0441\u044F",
    en: "Report"
  },
  "showcase.reportTitle": {
    ru: "\u0416\u0430\u043B\u043E\u0431\u0430 \u043D\u0430 \u0443\u0440\u043E\u0432\u0435\u043D\u044C \u2116 {0}",
    en: "Report level \u2116 {0}"
  },
  "showcase.reportSent": {
    ru: "\u0416\u0430\u043B\u043E\u0431\u0430 \u043E\u0442\u043F\u0440\u0430\u0432\u043B\u0435\u043D\u0430",
    en: "Report sent"
  },
  "showcase.reportFailed": {
    ru: "\u041D\u0435 \u0443\u0434\u0430\u043B\u043E\u0441\u044C \u043E\u0442\u043F\u0440\u0430\u0432\u0438\u0442\u044C \u0436\u0430\u043B\u043E\u0431\u0443",
    en: "Could not send the report"
  },
  "showcase.reportNoSession": {
    ru: "\u041F\u043E\u0436\u0430\u043B\u043E\u0432\u0430\u0442\u044C\u0441\u044F \u043C\u043E\u0436\u043D\u043E, \u043A\u043E\u0433\u0434\u0430 \u0438\u0433\u0440\u0430 \u043F\u043E\u0434\u043A\u043B\u044E\u0447\u0435\u043D\u0430 \u043A \u0441\u0435\u0440\u0432\u0435\u0440\u0443.",
    en: "You can report a level once the game is connected to the server."
  },
  "showcase.reason.REPORT_OFFENSIVE": {
    ru: "\u041E\u0441\u043A\u043E\u0440\u0431\u0438\u0442\u0435\u043B\u044C\u043D\u044B\u0439",
    en: "Offensive"
  },
  "showcase.reason.REPORT_BROKEN": {
    ru: "\u0421\u043B\u043E\u043C\u0430\u043D",
    en: "Broken"
  },
  "showcase.reason.REPORT_UNPLAYABLE": {
    ru: "\u041D\u0435 \u043F\u0440\u043E\u0439\u0442\u0438",
    en: "Cannot be passed"
  },
  "showcase.reason.REPORT_SPAM": {
    ru: "\u0421\u043F\u0430\u043C",
    en: "Spam"
  },
  "showcase.reason.REPORT_OTHER": {
    ru: "\u0414\u0440\u0443\u0433\u043E\u0435",
    en: "Other"
  },
  "showcase.endlessLead": {
    ru: "\u0411\u0435\u0441\u043A\u043E\u043D\u0435\u0447\u043D\u044B\u0439",
    en: "Endless"
  },
  "showcase.endlessMain": {
    ru: "\u0437\u0430\u0431\u0435\u0433",
    en: "run"
  },
  "showcase.endlessCopy": {
    ru: "\u0423\u0440\u043E\u0432\u043D\u0438 \u043E\u0434\u0438\u043D \u0437\u0430 \u0434\u0440\u0443\u0433\u0438\u043C, \u043F\u043E\u043A\u0430 \u043D\u0435 \u0443\u043F\u0430\u0434\u0451\u0442\u0435. \u041B\u0443\u0447\u0448\u0438\u0439 \u0437\u0430\u0431\u0435\u0433 \u0441\u0447\u0438\u0442\u0430\u0435\u0442\u0441\u044F \u043F\u043E \u043F\u0440\u043E\u0439\u0434\u0435\u043D\u043D\u044B\u043C \u0443\u0440\u043E\u0432\u043D\u044F\u043C.",
    en: "Levels one after another until you fall. Your best run counts the levels passed."
  },
  "showcase.start": {
    ru: "\u0421\u0442\u0430\u0440\u0442",
    en: "Start"
  },
  "showcase.next": {
    ru: "\u0414\u0430\u043B\u044C\u0448\u0435",
    en: "Next"
  },
  "showcase.stop": {
    ru: "\u0421\u0442\u043E\u043F",
    en: "Stop"
  },
  "showcase.endlessOn": {
    ru: "\u041F\u0440\u043E\u0439\u0434\u0435\u043D\u043E \u0443\u0440\u043E\u0432\u043D\u0435\u0439: {0}",
    en: "Levels passed: {0}"
  },
  "showcase.endlessOver": {
    ru: "\u0417\u0430\u0431\u0435\u0433 \u043E\u043A\u043E\u043D\u0447\u0435\u043D",
    en: "Run over"
  },
  "showcase.endlessResult": {
    ru: "\u041F\u0440\u043E\u0439\u0434\u0435\u043D\u043E \u0443\u0440\u043E\u0432\u043D\u0435\u0439: {0} \xB7 \u0432\u0440\u0435\u043C\u044F {1}",
    en: "Levels passed: {0} \xB7 time {1}"
  },
  "showcase.endlessBest": {
    ru: "\u041B\u0443\u0447\u0448\u0438\u0439 \u0437\u0430\u0431\u0435\u0433 \u2014 \u043F\u0440\u043E\u0439\u0434\u0435\u043D\u043E \u0443\u0440\u043E\u0432\u043D\u0435\u0439: {0}",
    en: "Best run \u2014 levels passed: {0}"
  },
  "showcase.dailyLead": {
    ru: "\u0423\u0440\u043E\u0432\u0435\u043D\u044C",
    en: "Level"
  },
  "showcase.dailyMain": {
    ru: "\u0434\u043D\u044F",
    en: "of the day"
  },
  "showcase.dailyToday": {
    ru: "\u0421\u0435\u0433\u043E\u0434\u043D\u044F \xB7 {0}",
    en: "Today \xB7 {0}"
  },
  "showcase.dailyCount": {
    ru: "{0} \u0438\u0437 {1} \u0434\u043D\u0435\u0439",
    en: "{0} of {1} days"
  },
  "showcase.dailyStrip": {
    ru: "\u0414\u043D\u0438 \u043F\u043E\u0434\u0440\u044F\u0434",
    en: "Days in a row"
  },
  "showcase.dailyRule": {
    ru: "\u041E\u0434\u0438\u043D \u0434\u0435\u043D\u044C \u043C\u043E\u0436\u043D\u043E \u043F\u0440\u043E\u043F\u0443\u0441\u0442\u0438\u0442\u044C \u2014 \u0441\u0435\u0440\u0438\u044F \u043F\u0440\u043E\u0434\u043E\u043B\u0436\u0438\u0442\u0441\u044F. \u041F\u0440\u043E\u043F\u0443\u0441\u0442\u0438\u0442\u0435 \u0432\u0442\u043E\u0440\u043E\u0439 \u2014 \u043E\u043D\u0430 \u043D\u0430\u0447\u043D\u0451\u0442\u0441\u044F \u0437\u0430\u043D\u043E\u0432\u043E.",
    en: "You may skip one day and the run goes on. Skip a second one and it starts over."
  },
  "showcase.dailyForgiven": {
    ru: "{0} \u043F\u0440\u043E\u043F\u0443\u0449\u0435\u043D \u2014 \u043F\u0440\u043E\u0449\u0435\u043D\u043E, \u0441\u0435\u0440\u0438\u044F \u043F\u0440\u043E\u0434\u043E\u043B\u0436\u0430\u0435\u0442\u0441\u044F. \u041F\u0440\u043E\u043F\u0443\u0441\u0442\u0438\u0442\u0435 \u0435\u0449\u0451 \u0434\u0435\u043D\u044C \u2014 \u043E\u043D\u0430 \u043D\u0430\u0447\u043D\u0451\u0442\u0441\u044F \u0437\u0430\u043D\u043E\u0432\u043E.",
    en: "{0} skipped \u2014 forgiven, the run goes on. Skip one more day and it starts over."
  },
  "showcase.dailyDevice": {
    ru: "\u0421\u0435\u0440\u0438\u044F \u0445\u0440\u0430\u043D\u0438\u0442\u0441\u044F \u043D\u0430 \u044D\u0442\u043E\u043C \u0443\u0441\u0442\u0440\u043E\u0439\u0441\u0442\u0432\u0435.",
    en: "The run is kept on this device."
  },
  "showcase.tabGrowing": {
    ru: "\u0420\u0430\u0441\u0442\u0443\u0449\u0435\u0435",
    en: "Growing"
  },
  "showcase.tabHard": {
    ru: "\u0421\u043B\u043E\u0436\u043D\u043E\u0435",
    en: "Hard"
  },
  "showcase.tabRating": {
    ru: "\u041F\u043E \u043E\u0446\u0435\u043D\u043A\u0430\u043C",
    en: "By rating"
  },
  "showcase.emptyRatingWhy": {
    ru: "\u0421\u044E\u0434\u0430 \u0435\u0449\u0451 \u043D\u0435 \u043F\u043E\u043F\u0430\u043B \u043D\u0438 \u043E\u0434\u0438\u043D \u0443\u0440\u043E\u0432\u0435\u043D\u044C: \u043D\u0443\u0436\u043D\u043E {0} \u0443\u043D\u0438\u043A\u0430\u043B\u044C\u043D\u044B\u0445 \u043F\u0440\u043E\u0445\u043E\u0436\u0434\u0435\u043D\u0438\u0439 \u0438 {1} \u043E\u0446\u0435\u043D\u043E\u043A.",
    en: "No level has reached this tab yet: it takes {0} unique finishes and {1} ratings."
  },
  "showcase.order.NEW": {
    ru: "\u0421\u043D\u0430\u0447\u0430\u043B\u0430 \u043D\u043E\u0432\u044B\u0435",
    en: "Newest first"
  },
  "showcase.orderBack.NEW": {
    ru: "\u0421\u043D\u0430\u0447\u0430\u043B\u0430 \u0441\u0442\u0430\u0440\u044B\u0435",
    en: "Oldest first"
  },
  "showcase.order.POPULAR": {
    ru: "\u0421\u043D\u0430\u0447\u0430\u043B\u0430 \u043F\u043E\u043F\u0443\u043B\u044F\u0440\u043D\u044B\u0435",
    en: "Most played first"
  },
  "showcase.orderBack.POPULAR": {
    ru: "\u0421\u043D\u0430\u0447\u0430\u043B\u0430 \u043C\u0430\u043B\u043E\u0438\u0437\u0432\u0435\u0441\u0442\u043D\u044B\u0435",
    en: "Least played first"
  },
  "showcase.order.GROWING": {
    ru: "\u0421\u043D\u0430\u0447\u0430\u043B\u0430 \u0431\u044B\u0441\u0442\u0440\u043E\u0440\u0430\u0441\u0442\u0443\u0449\u0438\u0435",
    en: "Fastest first"
  },
  "showcase.orderBack.GROWING": {
    ru: "\u0421\u043D\u0430\u0447\u0430\u043B\u0430 \u043C\u0435\u0434\u043B\u0435\u043D\u043D\u043E\u0440\u0430\u0441\u0442\u0443\u0449\u0438\u0435",
    en: "Slowest first"
  },
  "showcase.order.HARD": {
    ru: "\u0421\u043D\u0430\u0447\u0430\u043B\u0430 \u0441\u043B\u043E\u0436\u043D\u044B\u0435",
    en: "Hardest first"
  },
  "showcase.orderBack.HARD": {
    ru: "\u0421\u043D\u0430\u0447\u0430\u043B\u0430 \u043B\u0451\u0433\u043A\u0438\u0435",
    en: "Easiest first"
  },
  "showcase.order.RATING": {
    ru: "\u0421\u043D\u0430\u0447\u0430\u043B\u0430 \u043B\u0443\u0447\u0448\u0438\u0435",
    en: "Best rated first"
  },
  "showcase.orderBack.RATING": {
    ru: "\u0421\u043D\u0430\u0447\u0430\u043B\u0430 \u0445\u0443\u0434\u0448\u0438\u0435",
    en: "Lowest rated first"
  },
  "showcase.filters": {
    ru: "\u0424\u0438\u043B\u044C\u0442\u0440 \u043F\u043E \u0440\u0435\u0437\u0443\u043B\u044C\u0442\u0430\u0442\u0443",
    en: "Filter by result"
  },
  "showcase.filterPartial": {
    ru: "\u041F\u0440\u043E\u0439\u0434\u0435\u043D\u044B \u043D\u0435 \u043F\u043E\u043B\u043D\u043E\u0441\u0442\u044C\u044E",
    en: "Partly passed"
  },
  "showcase.filterUnplayed": {
    ru: "\u041D\u0435 \u043F\u0440\u043E\u0439\u0434\u0435\u043D\u044B",
    en: "Not passed"
  },
  "showcase.emptyFilter": {
    ru: "\u0417\u0434\u0435\u0441\u044C \u043F\u0443\u0441\u0442\u043E",
    en: "Nothing here"
  },
  "showcase.emptyPartialWhy": {
    ru: "\u0421\u0440\u0435\u0434\u0438 \u044D\u0442\u0438\u0445 \u0443\u0440\u043E\u0432\u043D\u0435\u0439 \u043D\u0435\u0442 \u043F\u0440\u043E\u0439\u0434\u0435\u043D\u043D\u044B\u0445 \u043D\u0435 \u043F\u043E\u043B\u043D\u043E\u0441\u0442\u044C\u044E.",
    en: "None of these levels is partly passed."
  },
  "showcase.emptyUnplayedWhy": {
    ru: "\u0412\u0441\u0435 \u044D\u0442\u0438 \u0443\u0440\u043E\u0432\u043D\u0438 \u0443\u0436\u0435 \u043F\u0440\u043E\u0439\u0434\u0435\u043D\u044B.",
    en: "None of these levels is left to pass."
  },
  "showcase.resultNone": {
    ru: "\u041D\u0435 \u043F\u0440\u043E\u0439\u0434\u0435\u043D",
    en: "Not passed"
  },
  "showcase.resultStars": {
    ru: "{0} \u0438\u0437 3",
    en: "{0} of 3"
  },
  "showcase.resultPassed": {
    ru: "\u041F\u0440\u043E\u0439\u0434\u0435\u043D \u043D\u0430 {0} \u0438\u0437 3",
    en: "Passed {0} of 3"
  },
  "showcase.resultBest": {
    ru: "\u043B\u0443\u0447\u0448\u0435\u0435 \u0432\u0440\u0435\u043C\u044F {0}",
    en: "best {0}"
  },
  "showcase.copyNumber": {
    ru: "\u041A\u043E\u043F\u0438\u0440\u043E\u0432\u0430\u0442\u044C \u2116",
    en: "Copy \u2116"
  },
  "showcase.copyNumberTitle": {
    ru: "\u041A\u043E\u043F\u0438\u0440\u0443\u0435\u0442 \u0446\u0438\u0444\u0440\u044B {0}",
    en: "Copies the digits {0}"
  },
  "showcase.copied": {
    ru: "\u0421\u043A\u043E\u043F\u0438\u0440\u043E\u0432\u0430\u043D\u043E",
    en: "Copied"
  },
  "showcase.save": {
    ru: "\u0421\u043E\u0445\u0440\u0430\u043D\u0438\u0442\u044C",
    en: "Save"
  },
  "showcase.recentLead": {
    ru: "\u041D\u0435\u0434\u0430\u0432\u043D\u043E",
    en: "Played"
  },
  "showcase.recentMain": {
    ru: "\u0441\u044B\u0433\u0440\u0430\u043D\u043D\u044B\u0435",
    en: "lately"
  },
  "showcase.savedLead": {
    ru: "\u0421\u043E\u0445\u0440\u0430\u043D\u0451\u043D\u043D\u044B\u0435",
    en: "Saved"
  },
  "showcase.savedMain": {
    ru: "\u0443\u0440\u043E\u0432\u043D\u0438",
    en: "levels"
  },
  "showcase.shelfEmpty": {
    ru: "\u041F\u043E\u043A\u0430 \u043D\u0438\u0447\u0435\u0433\u043E",
    en: "Nothing yet"
  },
  "showcase.recentEmpty": {
    ru: "\u0417\u0434\u0435\u0441\u044C \u043F\u043E\u044F\u0432\u044F\u0442\u0441\u044F \u0443\u0440\u043E\u0432\u043D\u0438, \u0432 \u043A\u043E\u0442\u043E\u0440\u044B\u0435 \u0432\u044B \u0441\u044B\u0433\u0440\u0430\u0435\u0442\u0435.",
    en: "Levels you play appear here."
  },
  "showcase.savedEmpty": {
    ru: "\u0417\u0434\u0435\u0441\u044C \u043F\u043E\u044F\u0432\u044F\u0442\u0441\u044F \u0443\u0440\u043E\u0432\u043D\u0438, \u043A\u043E\u0442\u043E\u0440\u044B\u0435 \u0432\u044B \u0441\u043E\u0445\u0440\u0430\u043D\u0438\u0442\u0435: \u043D\u0430\u0436\u043C\u0438\u0442\u0435 \xAB\u0421\u043E\u0445\u0440\u0430\u043D\u0438\u0442\u044C\xBB \u043D\u0430 \u043A\u0430\u0440\u0442\u043E\u0447\u043A\u0435.",
    en: "Levels you save appear here: press \u201CSave\u201D on a card."
  },
  "party.issuesTitle": {
    ru: "\u0412\u043E\u0437\u043C\u043E\u0436\u043D\u044B\u0435 \u043F\u0440\u043E\u0431\u043B\u0435\u043C\u044B",
    en: "Possible issues"
  },
  "party.issuesText": {
    ru: "\u042D\u0442\u0438 \u0441\u0438\u043C\u0432\u043E\u043B\u044B \u043F\u043E\u044F\u0432\u043B\u044F\u044E\u0442\u0441\u044F, \u043A\u043E\u0433\u0434\u0430 \u0435\u0441\u0442\u044C \u043F\u0440\u043E\u0431\u043B\u0435\u043C\u044B \u0441 \u0441\u0435\u0442\u044C\u044E \u0438\u043B\u0438 \u043F\u0440\u043E\u0438\u0437\u0432\u043E\u0434\u0438\u0442\u0435\u043B\u044C\u043D\u043E\u0441\u0442\u044C\u044E:",
    en: "These symbols will appear when there are performance or network problems:"
  },
  "party.issueNet": {
    ru: "\u041F\u043B\u043E\u0445\u043E\u0435 \u0441\u043E\u0435\u0434\u0438\u043D\u0435\u043D\u0438\u0435",
    en: "Bad connection"
  },
  "party.issueNetHint": {
    ru: "\u041F\u043E\u043F\u0440\u043E\u0431\u0443\u0439\u0442\u0435 \u0438\u0441\u043F\u043E\u043B\u044C\u0437\u043E\u0432\u0430\u0442\u044C \u0431\u043E\u043B\u0435\u0435 \u0441\u0442\u0430\u0431\u0438\u043B\u044C\u043D\u043E\u0435 \u0438\u043D\u0442\u0435\u0440\u043D\u0435\u0442-\u0441\u043E\u0435\u0434\u0438\u043D\u0435\u043D\u0438\u0435",
    en: "Try to find a more stable internet connection"
  },
  "party.issueFps": {
    ru: "\u041D\u0438\u0437\u043A\u0438\u0439 FPS",
    en: "Low FPS"
  },
  "party.issueFpsHint": {
    ru: "\u041F\u043E\u043D\u0438\u0437\u044C\u0442\u0435 \u043D\u0430\u0441\u0442\u0440\u043E\u0439\u043A\u0438 \u0433\u0440\u0430\u0444\u0438\u043A\u0438",
    en: "Lower your graphics settings"
  },
  "trail.title": {
    ru: "\u0422\u0440\u0435\u0439\u043B\u044B",
    en: "Trails"
  },
  "trail.locked": {
    ru: "\u0422\u0420\u0415\u0419\u041B \u0417\u0410\u041A\u0420\u042B\u0422",
    en: "TRAIL IS LOCKED"
  },
  "trail.variant": {
    ru: "\u0422\u0440\u0435\u0439\u043B {0}",
    en: "Trail {0}"
  },
  "trail.off": {
    ru: "\u0411\u0435\u0437 \u0442\u0440\u0435\u0439\u043B\u0430",
    en: "No trail"
  },
  "trail.stars": {
    ru: "\u0421\u043E\u0431\u0435\u0440\u0438\u0442\u0435 \u0432\u0441\u0435 \u0437\u0432\u0451\u0437\u0434\u044B \u0432 \u0440\u0435\u0436\u0438\u043C\u0435 \u0433\u0435\u0440\u043E\u044F, \u0447\u0442\u043E\u0431\u044B \u043E\u0442\u043A\u0440\u044B\u0442\u044C \u0442\u0440\u0435\u0439\u043B.",
    en: "Collect every star in Hero Mode to unlock this trail."
  },
  "trail.shards": {
    ru: "\u0426\u0435\u043D\u0430 \u0432 \u043E\u0441\u043A\u043E\u043B\u043A\u0430\u0445 \u0433\u0435\u0440\u043E\u044F. \u041E\u0442\u043A\u0440\u044B\u0442\u0438\u0435 \u043F\u043E\u043A\u0430 \u043D\u0435\u0434\u043E\u0441\u0442\u0443\u043F\u043D\u043E.",
    en: "Price in hero shards. Unlocking is not available yet."
  },
  "heroTrail.currency": {
    ru: "\u0412\u0430\u043B\u044E\u0442\u0430: {0}",
    en: "{0} currency"
  },
  "heroTrail.case": {
    ru: "\u0427\u0435\u043C\u043E\u0434\u0430\u043D: {0}",
    en: "{0} case"
  },
  "heroTrail.caseHint": {
    ru: "\u041F\u0440\u043E\u0445\u043E\u0434\u0438\u0442\u0435 \u0443\u0440\u043E\u0432\u043D\u0438 \u044D\u0442\u043E\u0433\u043E \u0433\u0435\u0440\u043E\u044F \u0438 \u043E\u0442\u043A\u0440\u044B\u0432\u0430\u0439\u0442\u0435 \u0447\u0435\u043C\u043E\u0434\u0430\u043D\u044B \u0441 \u0448\u0430\u0440\u0434\u0430\u043C\u0438 \u0442\u0440\u0435\u0439\u043B\u043E\u0432.",
    en: "Play this hero\u2019s levels and open cases with trail shards."
  },
  "heroTrail.shardsHint": {
    ru: "\u0421\u043E\u0431\u0438\u0440\u0430\u0439\u0442\u0435 \u0448\u0430\u0440\u0434\u044B, \u0447\u0442\u043E\u0431\u044B \u043E\u0442\u043A\u0440\u044B\u0442\u044C \u0442\u0440\u0435\u0439\u043B.",
    en: "Collect shards to unlock a trail."
  },
  "heroTrail.popupHint": {
    ru: "\u0427\u0442\u043E\u0431\u044B \u043E\u0442\u043A\u0440\u044B\u0442\u044C \u0442\u0440\u0435\u0439\u043B, \u0441\u043E\u0431\u0435\u0440\u0438\u0442\u0435 \u0448\u0430\u0440\u0434\u044B \u0432 \u0443\u0440\u043E\u0432\u043D\u044F\u0445 \u0433\u0435\u0440\u043E\u0439\u0441\u043A\u043E\u0433\u043E \u0440\u0435\u0436\u0438\u043C\u0430.",
    en: "Collect shards in Hero Mode levels to unlock the trail."
  },
  "heroTrail.reward": {
    ru: "{0} \xB7 \u0422\u0440\u0435\u0439\u043B {1}",
    en: "{0} \xB7 Trail {1}"
  },
  "heroTrail.unlocked": {
    ru: "\u0422\u0440\u0435\u0439\u043B \u043E\u0442\u043A\u0440\u044B\u0442!",
    en: "Trail unlocked!"
  },
  "heroTrail.buy": {
    ru: "\u041E\u0442\u043A\u0440\u044B\u0442\u044C \u0437\u0430 {0} \u0448\u0430\u0440\u0434\u043E\u0432",
    en: "Unlock for {0} shards"
  },
  "heroTrail.previous": {
    ru: "\u0421\u043D\u0430\u0447\u0430\u043B\u0430 \u043E\u0442\u043A\u0440\u043E\u0439\u0442\u0435 \u043F\u0440\u0435\u0434\u044B\u0434\u0443\u0449\u0438\u0439 \u0442\u0440\u0435\u0439\u043B.",
    en: "Unlock the preceding trail first."
  },
  "trail.heroLocked": {
    ru: "\u041E\u0442\u043A\u0440\u043E\u0439\u0442\u0435 \u0433\u0435\u0440\u043E\u044F, \u0447\u0442\u043E\u0431\u044B \u043D\u0430\u0434\u0435\u0442\u044C \u0435\u0433\u043E \u0442\u0440\u0435\u0439\u043B\u044B.",
    en: "Unlock this hero to equip their trails."
  },
  "trail.loading": {
    ru: "\u0417\u0430\u0433\u0440\u0443\u0437\u043A\u0430 \u043F\u0440\u0435\u0432\u044C\u044E\u2026",
    en: "Loading preview\u2026"
  },
  "trail.noVideo": {
    ru: "\u041D\u0435 \u0443\u0434\u0430\u043B\u043E\u0441\u044C \u0437\u0430\u0433\u0440\u0443\u0437\u0438\u0442\u044C \u043F\u0440\u0435\u0432\u044C\u044E. \u0417\u0430\u043A\u0440\u043E\u0439\u0442\u0435 \u043E\u043A\u043D\u043E \u0438 \u043F\u043E\u043F\u0440\u043E\u0431\u0443\u0439\u0442\u0435 \u0435\u0449\u0451 \u0440\u0430\u0437.",
    en: "Preview could not load. Close this window and try again."
  },
  "trail.playVideo": {
    ru: "\u041D\u0430\u0436\u043C\u0438\u0442\u0435 \u25B6 \u043D\u0430 \u0432\u0438\u0434\u0435\u043E, \u0447\u0442\u043E\u0431\u044B \u0437\u0430\u043F\u0443\u0441\u0442\u0438\u0442\u044C \u043F\u0440\u0435\u0432\u044C\u044E.",
    en: "Press \u25B6 on the video to start the preview."
  },
  "skin.coins": {
    ru: "\u041C\u041E\u041D\u0415\u0422\u042B",
    en: "COINS"
  },
  "skin.boxes": {
    ru: "\u043A\u043E\u0440\u043E\u0431\u043A\u0438",
    en: "Cases"
  },
  "skin.blueprints": {
    ru: "\u0447\u0435\u0440\u0442\u0435\u0436\u0438 \u0433\u0435\u0440\u043E\u0435\u0432",
    en: "Hero Blueprints"
  },
  "skin.skins": {
    ru: "\u0433\u0435\u0440\u043E\u0435\u0432",
    en: "Heroes"
  },
  "collection.built": {
    ru: "\u0421\u041E\u0411\u0420\u0410\u041D\u041E",
    en: "COLLECTED"
  },
  "collection.onYou": {
    ru: "\u0432\u044B\u0431\u0440\u0430\u043D",
    en: "selected"
  },
  "collection.equip": {
    ru: "\u0432\u044B\u0431\u0440\u0430\u0442\u044C",
    en: "select"
  },
  "collection.button": {
    ru: "\u041A\u043E\u043B\u043B\u0435\u043A\u0446\u0438\u044F",
    en: "Collection"
  },
  "collection.dismiss": {
    ru: "\u0417\u0410\u041A\u0420\u042B\u0422\u042C",
    en: "CLOSE"
  },
  "heroes.choice": {
    ru: "\u0412\u044B\u0431\u043E\u0440 \u0433\u0435\u0440\u043E\u044F",
    en: "Choose a hero"
  },
  "heroes.locked": {
    ru: "\u0421\u043E\u0431\u0435\u0440\u0438\u0442\u0435 \u043F\u0435\u0440\u0432\u043E\u0433\u043E \u0433\u0435\u0440\u043E\u044F",
    en: "Collect your first hero"
  },
  "hero.newText": {
    ru: "\u041D\u041E\u0412\u042B\u0419 \u0413\u0415\u0420\u041E\u0419",
    en: "NEW HERO"
  },
  "hero.shard": {
    ru: "\u0427\u0415\u0420\u0422\u0401\u0416 \u0413\u0415\u0420\u041E\u042F",
    en: "HERO BLUEPRINT"
  },
  "hero.closest": {
    ru: "\u0411\u041B\u0418\u0416\u0415 \u0412\u0421\u0415\u0425",
    en: "CLOSEST HERO"
  },
  "shards.count": {
    ru: "{0} / {1} \u0447\u0435\u0440\u0442\u0435\u0436\u0435\u0439",
    en: "{0} / {1} blueprints"
  },
  levelsBtn: {
    ru: "\u0423\u0420\u041E\u0412\u041D\u0418",
    en: "LEVELS"
  },
  "levels.choose": {
    ru: "\u0412\u042B\u0411\u0415\u0420\u0418\u0422\u0415 \u041C\u0418\u0421\u0421\u0418\u042E",
    en: "CHOOSE A MISSION"
  },
  "levels.title": {
    ru: "\u0423\u0420\u041E\u0412\u041D\u0418",
    en: "LEVELS"
  },
  "levels.missions": {
    ru: "\u041C\u0418\u0421\u0421\u0418\u0418",
    en: "MISSIONS"
  },
  "levels.bonusLevels": {
    ru: "\u0411\u041E\u041D\u0423\u0421\u041D\u042B\u0415 \u0423\u0420\u041E\u0412\u041D\u0418",
    en: "BONUS LEVELS"
  },
  "levels.areas": {
    ru: "\u041B\u041E\u041A\u0410\u0426\u0418\u0418",
    en: "AREAS"
  },
  "levels.mission": {
    ru: "\u041C\u0418\u0421\u0421\u0418\u042F {0}",
    en: "MISSION {0}"
  },
  "levels.chase": {
    ru: "\u041F\u041E\u0413\u041E\u041D\u042F {0}",
    en: "CHASE {0}"
  },
  "levels.bonus": {
    ru: "\u0411\u041E\u041D\u0423\u0421 {0}",
    en: "BONUS {0}"
  },
  "levels.hardmode": {
    ru: "\u0425\u0410\u0420\u0414\u041C\u041E\u0414",
    en: "HARDMODE"
  },
  "levels.hardTrack": {
    ru: "\u0425\u0410\u0420\u0414 {0}",
    en: "HARD {0}"
  },
  "levels.locked": {
    ru: "\u0423\u0420\u041E\u0412\u0415\u041D\u042C \u0417\u0410\u041A\u0420\u042B\u0422",
    en: "LEVEL IS LOCKED"
  },
  "levels.lockedPopup": {
    ru: "\u041F\u0440\u043E\u0439\u0434\u0438\u0442\u0435 \u043F\u0440\u0435\u0434\u044B\u0434\u0443\u0449\u0438\u0439 \u0443\u0440\u043E\u0432\u0435\u043D\u044C \u0445\u043E\u0442\u044F \u0431\u044B \u043D\u0430 {0}, \u0447\u0442\u043E\u0431\u044B \u043E\u0442\u043A\u0440\u044B\u0442\u044C \u0441\u043B\u0435\u0434\u0443\u044E\u0449\u0438\u0439.",
    en: "Complete previous Level with at least {0} to unlock next one."
  },
  "levels.lockedPrice": {
    ru: "{0} \u0417\u0412\u0415\u0417\u0414\u0423",
    en: "{0} STAR"
  },
  "prefs.button": {
    ru: "\u041D\u0430\u0441\u0442\u0440\u043E\u0439\u043A\u0438",
    en: "Settings"
  },
  "fullscreen.button": {
    ru: "\u0412\u043E \u0432\u0435\u0441\u044C \u044D\u043A\u0440\u0430\u043D",
    en: "Fullscreen"
  },
  "fullscreen.exit": {
    ru: "\u0412\u044B\u0439\u0442\u0438 \u0438\u0437 \u043F\u043E\u043B\u043D\u043E\u0433\u043E \u044D\u043A\u0440\u0430\u043D\u0430",
    en: "Exit fullscreen"
  },
  "clip.screenshot": {
    ru: "\u0412\u0438\u0434\u0435\u043E \u0437\u0434\u0435\u0441\u044C \u043D\u0435 \u0441\u043E\u0431\u0440\u0430\u0442\u044C \u2014 \u0431\u0443\u0434\u0435\u0442 \u0441\u043D\u0438\u043C\u043E\u043A \u044D\u043A\u0440\u0430\u043D\u0430",
    en: "Video is not available here \u2014 a screenshot will be taken"
  },
  "clip.stop": {
    ru: "\u0421\u0442\u043E\u043F ({0})",
    en: "Stop ({0})"
  },
  "clip.record": {
    ru: "\u0417\u0430\u043F\u0438\u0441\u0430\u0442\u044C \u043A\u043B\u0438\u043F ({0})",
    en: "Record a clip ({0})"
  },
  "clip.building": {
    ru: "\u0421\u041E\u0411\u0418\u0420\u0410\u042E \u041A\u041B\u0418\u041F\u2026",
    en: "BUILDING THE CLIP\u2026"
  },
  "clip.noSound": {
    ru: "\u0411\u0415\u0417 \u0417\u0412\u0423\u041A\u0410",
    en: "NO SOUND"
  },
  "clip.format": {
    ru: "\u0424\u041E\u0420\u041C\u0410\u0422",
    en: "FORMAT"
  },
  "clip.shorts": {
    ru: "9:16 \u0414\u041B\u042F \u0428\u041E\u0420\u0422\u0421\u041E\u0412",
    en: "9:16 FOR SHORTS"
  },
  "clip.trim": {
    ru: "\u041E\u0411\u0420\u0415\u0417\u041A\u0410",
    en: "TRIM"
  },
  "clip.trimFailed": {
    ru: "\u043E\u0431\u0440\u0435\u0437\u0430\u0442\u044C \u043D\u0435 \u0432\u044B\u0448\u043B\u043E \u2014 \u0441\u043E\u0445\u0440\u0430\u043D\u0438\u0442\u0441\u044F \u0446\u0435\u043B\u0438\u043A\u043E\u043C",
    en: "could not trim \u2014 the whole clip will be saved"
  },
  "clip.save": {
    ru: "\u0421\u041E\u0425\u0420\u0410\u041D\u0418\u0422\u042C",
    en: "SAVE"
  },
  "clip.share": {
    ru: "\u041F\u041E\u0414\u0415\u041B\u0418\u0422\u042C\u0421\u042F",
    en: "SHARE"
  },
  "clip.delete": {
    ru: "\u0423\u0414\u0410\u041B\u0418\u0422\u042C",
    en: "DELETE"
  },
  "clip.close": {
    ru: "\u0417\u0410\u041A\u0420\u042B\u0422\u042C",
    en: "CLOSE"
  },
  "clip.tooShort": {
    ru: "\u0421\u041B\u0418\u0428\u041A\u041E\u041C \u041A\u041E\u0420\u041E\u0422\u041A\u041E \u2014 \u041D\u0415\u0427\u0415\u0413\u041E \u0421\u041E\u0411\u0418\u0420\u0410\u0422\u042C",
    en: "TOO SHORT \u2014 NOTHING TO BUILD"
  },
  "clip.encoderFailed": {
    ru: "\u0417\u0410\u041F\u0418\u0421\u042C \u0421\u041E\u0420\u0412\u0410\u041B\u0410\u0421\u042C \u2014 \u041E\u0422\u041A\u0410\u0417\u0410\u041B \u042D\u041D\u041A\u041E\u0414\u0415\u0420",
    en: "RECORDING FAILED \u2014 THE ENCODER GAVE UP"
  },
  "clip.noPresses": {
    ru: "\u0412 \u042D\u0422\u041E\u041C \u0417\u0410\u0411\u0415\u0413\u0415 \u041D\u0415\u0422 \u041D\u0410\u0416\u0410\u0422\u0418\u0419",
    en: "THIS RUN HAS NO PRESSES"
  },
  "clip.noMoments": {
    ru: "\u0412 \u042D\u0422\u041E\u041C \u0417\u0410\u0411\u0415\u0413\u0415 \u041D\u0415 \u041D\u0410\u0428\u041B\u041E\u0421\u042C \u041C\u041E\u041C\u0415\u041D\u0422\u041E\u0412",
    en: "NO MOMENTS FOUND IN THIS RUN"
  },
  "clip.buildFailed": {
    ru: "\u041A\u041B\u0418\u041F \u041D\u0415 \u0421\u041E\u0411\u0420\u0410\u041B\u0421\u042F",
    en: "THE CLIP COULD NOT BE BUILT"
  },
  "clip.seconds": {
    ru: "{0} \u0441",
    en: "{0} s"
  },
  "clip.span": {
    ru: "{0}\u2013{1} \u0441 \xB7 {2} \u0441",
    en: "{0}\u2013{1} s \xB7 {2} s"
  },
  "clip.megabytes": {
    ru: "{0} \u041C\u0411",
    en: "{0} MB"
  },
  "clip.highlights": {
    ru: "\u0425\u0410\u0419\u041B\u0410\u0419\u0422\u042B",
    en: "HIGHLIGHTS"
  },
  "clip.highlightsBuilding": {
    ru: "\u0421\u041E\u0411\u0418\u0420\u0410\u042E\u2026",
    en: "BUILDING\u2026"
  },
  "menu.events": {
    ru: "\u0421\u041E\u0411\u042B\u0422\u0418\u042F",
    en: "EVENTS"
  },
  "menu.unlockAll": {
    ru: "\u0421\u043D\u044F\u0442\u044C \u0437\u0430\u043C\u043A\u0438",
    en: "Unlock all"
  },
  "area.DOWNTOWN": {
    ru: "\u0426\u0415\u041D\u0422\u0420",
    en: "DOWNTOWN"
  },
  "area.CONSTRUCTION": {
    ru: "\u0421\u0422\u0420\u041E\u0419\u041A\u0410",
    en: "CONSTRUCTION"
  },
  "area.TECHPARK": {
    ru: "\u0422\u0415\u0425\u041D\u041E\u041F\u0410\u0420\u041A",
    en: "TECH PARK"
  },
  menu: {
    ru: "\u041C\u0415\u041D\u042E",
    en: "MENU"
  },
  "lobby.playIt": {
    ru: "\u0418\u0413\u0420\u0410\u0422\u042C",
    en: "PLAY"
  },
  "lobby.create": {
    ru: "\u0421\u041E\u0417\u0414\u0410\u0422\u042C",
    en: "CREATE"
  },
  "lobby.skinList": {
    ru: "\u0421\u041A\u0418\u041D\u042B",
    en: "SKINS"
  },
  "modeName.classic": {
    ru: "\u041A\u041B\u0410\u0421\u0421\u0418\u041A\u0410",
    en: "CLASSIC"
  },
  "modeName.hard": {
    ru: "\u0425\u0410\u0420\u0414",
    en: "HARD"
  },
  "modeName.pvp": {
    ru: "PVP",
    en: "PVP"
  },
  "modeName.showcase": {
    ru: "\u0412\u0418\u0422\u0420\u0418\u041D\u0410",
    en: "SHOWCASE"
  },
  "modeName.locked": {
    ru: "\u0420\u0415\u0416\u0418\u041C \u0417\u0410\u041A\u0420\u042B\u0422",
    en: "MODE IS LOCKED"
  },
  "modeName.threshold": {
    ru: "\u041D\u0430\u0431\u0435\u0440\u0438\u0442\u0435 {0} \u2605, \u0447\u0442\u043E\u0431\u044B \u043E\u0442\u043A\u0440\u044B\u0442\u044C",
    en: "Reach {0} STARS to unlock"
  },
  "modeName.soon": {
    ru: "\u0421\u043A\u043E\u0440\u043E",
    en: "Coming soon"
  },
  "modeName.thresholdPopup": {
    ru: "\u041D\u0430\u0431\u0435\u0440\u0438\u0442\u0435 {0}, \u0447\u0442\u043E\u0431\u044B \u043E\u0442\u043A\u0440\u044B\u0442\u044C.",
    en: "Reach {0} to unlock."
  },
  "modeName.thresholdPrice": {
    ru: "{0} \u0417\u0412\u0401\u0417\u0414",
    en: "{0} STARS"
  },
  "modeName.soonPopup": {
    ru: "\u041C\u044B \u0433\u043E\u0442\u043E\u0432\u0438\u043C \u0434\u043B\u044F \u0432\u0430\u0441 \u043A\u043E\u0435-\u0447\u0442\u043E \u0438\u043D\u0442\u0435\u0440\u0435\u0441\u043D\u043E\u0435...",
    en: "We are working on something very interesting for you..."
  },
  "challenge.done": {
    ru: "\u0418\u0421\u041F\u042B\u0422\u0410\u041D\u0418\u0415 \u041F\u0420\u041E\u0419\u0414\u0415\u041D\u041E",
    en: "CHALLENGE COMPLETED"
  },
  "challenge.donePopup": {
    ru: "\u0412\u0441\u0435 \u0431\u043E\u043D\u0443\u0441\u043D\u044B\u0435 \u0443\u0440\u043E\u0432\u043D\u0438 \u043F\u0440\u043E\u0439\u0434\u0435\u043D\u044B \u043D\u0430 \u0442\u0440\u0438 \u0437\u0432\u0435\u0437\u0434\u044B.",
    en: "Every bonus level is done on three stars."
  },
  "story.ready": {
    ru: "\u0421\u042E\u0416\u0415\u0422 \u041F\u0420\u041E\u0419\u0414\u0415\u041D!",
    en: "Story mode completed!"
  },
  "story.question": {
    ru: "\u041F\u0440\u043E\u0432\u0435\u0440\u044C\u0442\u0435, \u0441\u043F\u0440\u0430\u0432\u0438\u0442\u0435\u0441\u044C \u043B\u0438 \u0442\u0435\u043F\u0435\u0440\u044C \u0441 \u0445\u0430\u0440\u0434\u043C\u043E\u0434\u043E\u043C?",
    en: "Find out can you complete hardmode now?"
  },
  "story.vector2": {
    ru: "\u041F\u0440\u043E\u0434\u043E\u043B\u0436\u0435\u043D\u0438\u0435 \u0438\u0441\u0442\u043E\u0440\u0438\u0438 \u2014 \u0432 Vector 2!",
    en: "Find out the rest of the story in Vector 2!"
  },
  "story.toHardmode": {
    ru: "\u0425\u0410\u0420\u0414\u041C\u041E\u0414",
    en: "HARDMODE"
  },
  "story.toVector2": {
    ru: "VECTOR 2",
    en: "VECTOR 2"
  },
  "story.close": {
    ru: "\u0417\u0410\u041A\u0420\u042B\u0422\u042C",
    en: "CLOSE"
  },
  "blueprints.toGo": {
    ru: "\u0421\u041E\u0411\u0415\u0420\u0418\u0422\u0415 \u0415\u0429\u0401 {0} \u0427\u0415\u0420\u0422\u0415\u0416\u0415\u0419, \u0427\u0422\u041E\u0411\u042B \u041E\u0422\u041A\u0420\u042B\u0422\u042C \u0413\u0415\u0420\u041E\u042F",
    en: "COLLECT {0} MORE BLUEPRINTS TO UNLOCK THIS HERO"
  },
  "blueprints.isDone": {
    ru: "\u041D\u041E\u0412\u042B\u0419 \u0413\u0415\u0420\u041E\u0419 \u041E\u0422\u041A\u0420\u042B\u0422",
    en: "NEW HERO UNLOCKED"
  },
  "blueprints.double": {
    ru: "\xD72 \u0417\u0410 \u0420\u041E\u041B\u0418\u041A \u{1F3AC}",
    en: "X2 WATCH AD \u{1F3AC}"
  },
  "blueprints.next": {
    ru: "\u0414\u0410\u041B\u042C\u0428\u0415",
    en: "CONTINUE"
  },
  "prefs.title": {
    ru: "\u041D\u0430\u0441\u0442\u0440\u043E\u0439\u043A\u0438",
    en: "Settings"
  },
  "prefs.idCopied": {
    ru: "ID \u041F\u041E\u041B\u042C\u0417\u041E\u0412\u0410\u0422\u0415\u041B\u042F \u0421\u041A\u041E\u041F\u0418\u0420\u041E\u0412\u0410\u041D",
    en: "USER ID COPIED"
  },
  "screen.help": {
    ru: "\u041F\u043E\u043C\u043E\u0449\u044C",
    en: "Help"
  },
  "screen.toMenu": {
    ru: "\u0412 \u043C\u0435\u043D\u044E",
    en: "Home"
  },
  "screen.stars": {
    ru: "\u0417\u0432\u0451\u0437\u0434\u044B",
    en: "Stars"
  },
  "screen.coins": {
    ru: "\u041C\u043E\u043D\u0435\u0442\u044B",
    en: "Coins"
  },
  "screen.settings": {
    ru: "\u041D\u0430\u0441\u0442\u0440\u043E\u0439\u043A\u0438",
    en: "Settings"
  },
  "screen.pause": {
    ru: "\u041F\u0430\u0443\u0437\u0430",
    en: "Pause"
  },
  "screen.close": {
    ru: "\u0417\u0430\u043A\u0440\u044B\u0442\u044C",
    en: "Close"
  },
  "state.on": {
    ru: "\u0412\u041A\u041B",
    en: "ON"
  },
  "state.off": {
    ru: "\u0412\u042B\u041A\u041B",
    en: "OFF"
  },
  "button.video": {
    ru: "\u0421\u041C\u041E\u0422\u0420\u0415\u0422\u042C",
    en: "WATCH"
  },
  "case.upgrade": {
    ru: "\u041A\u043E\u0441\u043D\u0438\u0442\u0435\u0441\u044C, \u0447\u0442\u043E\u0431\u044B \u0443\u043B\u0443\u0447\u0448\u0438\u0442\u044C",
    en: "Tap to Upgrade"
  },
  "case.upgradeKey": {
    ru: "\u041D\u0430\u0436\u043C\u0438\u0442\u0435 (\u041F\u0420\u041E\u0411\u0415\u041B), \u0447\u0442\u043E\u0431\u044B \u0443\u043B\u0443\u0447\u0448\u0438\u0442\u044C",
    en: "Tap (SPACE) to Upgrade"
  },
  "case.open": {
    ru: "\u041A\u043E\u0441\u043D\u0438\u0442\u0435\u0441\u044C, \u0447\u0442\u043E\u0431\u044B \u043E\u0442\u043A\u0440\u044B\u0442\u044C",
    en: "Tap to Open"
  },
  "case.openKey": {
    ru: "\u041D\u0430\u0436\u043C\u0438\u0442\u0435 (\u041F\u0420\u041E\u0411\u0415\u041B), \u0447\u0442\u043E\u0431\u044B \u043E\u0442\u043A\u0440\u044B\u0442\u044C",
    en: "Tap (SPACE) to Open"
  },
  "case.title": {
    ru: "\u041A\u0415\u0419\u0421 \u0411\u0415\u0413\u0423\u041D\u0410",
    en: "RUNNER CASE"
  },
  "case.tap": {
    ru: "\u041A\u043E\u0441\u043D\u0438\u0442\u0435\u0441\u044C, \u0447\u0442\u043E\u0431\u044B \u043F\u0440\u043E\u0434\u043E\u043B\u0436\u0438\u0442\u044C",
    en: "Tap to Continue"
  },
  "case.continueKey": {
    ru: "\u041D\u0430\u0436\u043C\u0438\u0442\u0435 (\u041F\u0420\u041E\u0411\u0415\u041B), \u0447\u0442\u043E\u0431\u044B \u043F\u0440\u043E\u0434\u043E\u043B\u0436\u0438\u0442\u044C",
    en: "Tap (SPACE) to Continue"
  },
  "case.bar": {
    ru: "\u041F\u0440\u043E\u0433\u0440\u0435\u0441\u0441 \u043A\u0435\u0439\u0441\u0430",
    en: "Case progress"
  },
  "skin.equip": {
    ru: "\u0412\u042B\u0411\u0420\u0410\u0422\u042C",
    en: "SELECT"
  },
  "skin.equipped": {
    ru: "\u0412\u042B\u0411\u0420\u0410\u041D",
    en: "SELECTED"
  },
  "time.hoursMinutes": {
    ru: "{0} \u0447 {1} \u043C\u0438\u043D",
    en: "{0}h {1}m"
  },
  "time.minutes": {
    ru: "{0} \u043C\u0438\u043D",
    en: "{0}m"
  },
  "lobby.levels": {
    ru: "\u0423\u0440\u043E\u0432\u043D\u0438 {0}",
    en: "Levels {0}"
  },
  "lobby.modeLocked": {
    ru: "{0}: \u043D\u0443\u0436\u043D\u043E \u0437\u0432\u0451\u0437\u0434 \u2014 {1}",
    en: "{0}: needs {1} stars"
  },
  "lobby.openCase": {
    ru: "\u041E\u0422\u041A\u0420\u042B\u0422\u042C",
    en: "OPEN"
  },
  "screen.challengeRules": {
    ru: "\u041F\u0440\u0430\u0432\u0438\u043B\u0430 \u0438\u0441\u043F\u044B\u0442\u0430\u043D\u0438\u044F",
    en: "Challenge rules"
  },
  "screen.extras": {
    ru: "\u0411\u043E\u043D\u0443\u0441\u044B",
    en: "Bonuses"
  },
  "screen.tricks": {
    ru: "\u0422\u0440\u044E\u043A\u0438",
    en: "Tricks"
  },
  "screen.shocker": {
    ru: "\u0428\u043E\u043A\u0435\u0440\u044B",
    en: "Shockers"
  },
  "offer.forAd": {
    ru: "\u041F\u043E\u0441\u043C\u043E\u0442\u0440\u0438\u0442\u0435 \u043A\u043E\u0440\u043E\u0442\u043A\u0438\u0439 \u0440\u043E\u043B\u0438\u043A \u2014 \u0438 \u043E\u043D \u0432\u0430\u0448.",
    en: "Watch a short video and it is yours."
  },
  "offer.skipTitle": {
    ru: "\u041F\u0420\u041E\u041F\u0423\u0421\u0422\u0418\u0422\u042C \u0423\u0420\u041E\u0412\u0415\u041D\u042C",
    en: "SKIP LEVEL"
  },
  "offer.skipText": {
    ru: "\u041F\u0435\u0440\u0435\u0439\u0442\u0438 \u043A \u0441\u043B\u0435\u0434\u0443\u044E\u0449\u0435\u043C\u0443 \u0443\u0440\u043E\u0432\u043D\u044E \u0437\u0430 \u043F\u0440\u043E\u0441\u043C\u043E\u0442\u0440 \u043A\u043E\u0440\u043E\u0442\u043A\u043E\u0433\u043E \u0440\u043E\u043B\u0438\u043A\u0430.",
    en: "Move on to the next level by watching a short video."
  },
  "offer.get": {
    ru: "\u041F\u041E\u041B\u0423\u0427\u0418\u0422\u042C",
    en: "GET"
  },
  "offer.skip": {
    ru: "\u041F\u0420\u041E\u041F\u0423\u0421\u0422\u0418\u0422\u042C",
    en: "SKIP"
  },
  "offer.next": {
    ru: "\u041D\u0415\u0422, \u0421\u041F\u0410\u0421\u0418\u0411\u041E",
    en: "NO, THANKS"
  },
  "offer.shockerSpoken": {
    ru: "\u041F\u043E\u043B\u0443\u0447\u0438\u0442\u044C \u0448\u043E\u043A\u0435\u0440 \u0437\u0430 \u043F\u0440\u043E\u0441\u043C\u043E\u0442\u0440 \u0440\u0435\u043A\u043B\u0430\u043C\u044B",
    en: "Get the shocker by watching an ad"
  },
  "offer.skipSpoken": {
    ru: "\u041F\u0440\u043E\u043F\u0443\u0441\u0442\u0438\u0442\u044C \u0443\u0440\u043E\u0432\u0435\u043D\u044C \u0437\u0430 \u043F\u0440\u043E\u0441\u043C\u043E\u0442\u0440 \u0440\u0435\u043A\u043B\u0430\u043C\u044B",
    en: "Skip the level by watching an ad"
  },
  "screen.skip": {
    ru: "\u041F\u0440\u043E\u043F\u0443\u0441\u0442\u0438\u0442\u044C \u0443\u0440\u043E\u0432\u0435\u043D\u044C",
    en: "Skip level"
  },
  "ad.noAd": {
    ru: "\u0420\u041E\u041B\u0418\u041A \u041D\u0415 \u041F\u041E\u041A\u0410\u0417\u0410\u041B\u0421\u042F",
    en: "NO VIDEO"
  },
  "ad.noAdText": {
    ru: "\u0420\u0435\u043A\u043B\u0430\u043C\u0430 \u0441\u0435\u0439\u0447\u0430\u0441 \u043D\u0435\u0434\u043E\u0441\u0442\u0443\u043F\u043D\u0430, \u043D\u0430\u0433\u0440\u0430\u0434\u0430 \u043D\u0435 \u0432\u044B\u0434\u0430\u043D\u0430. \u041F\u043E\u043F\u0440\u043E\u0431\u0443\u0439\u0442\u0435 \u0435\u0449\u0451 \u0440\u0430\u0437 \u043F\u043E\u0437\u0436\u0435.",
    en: "Ads are unavailable right now, so no reward was given. Try again later."
  },
  "arrow.right": {
    ru: "\u0412\u043F\u0440\u0430\u0432\u043E",
    en: "Right"
  },
  "arrow.left": {
    ru: "\u0412\u043B\u0435\u0432\u043E",
    en: "Left"
  },
  "arrow.up": {
    ru: "\u0412\u0432\u0435\u0440\u0445",
    en: "Up"
  },
  "arrow.down": {
    ru: "\u0412\u043D\u0438\u0437",
    en: "Down"
  },
  "scheme.keyboard": {
    ru: "\u041A\u041B\u0410\u0412\u0418\u0410\u0422\u0423\u0420\u0410",
    en: "KEYBOARD"
  },
  "scheme.swipes": {
    ru: "\u0421\u0412\u0410\u0419\u041F\u042B",
    en: "SWIPES"
  },
  "scheme.buttons": {
    ru: "\u041A\u041D\u041E\u041F\u041A\u0418",
    en: "BUTTONS"
  },
  "stars.title": {
    ru: "\u0417\u0432\u0451\u0437\u0434\u044B",
    en: "Stars"
  },
  "stars.description": {
    ru: "\u041A\u0430\u0436\u0434\u0430\u044F <b>\u0437\u0432\u0435\u0437\u0434\u0430</b> \u0434\u0430\u0451\u0442\u0441\u044F \u0437\u0430 \u0441\u0432\u043E\u0451 \u0443\u0441\u043B\u043E\u0432\u0438\u0435:",
    en: "Each <b>Star</b> has specific condition:"
  },
  "stars.endsIn": {
    ru: "\u0417\u0430\u0432\u0435\u0440\u0448\u0438\u0442\u0435 \u0443\u0440\u043E\u0432\u0435\u043D\u044C",
    en: "Run to the end"
  },
  "stars.allBonuses": {
    ru: "\u0421\u043E\u0431\u0435\u0440\u0438\u0442\u0435 \u0432\u0441\u0435 \u0431\u043E\u043D\u0443\u0441\u044B",
    en: "Collect all bonuses"
  },
  "stars.allTricks": {
    ru: "\u0412\u044B\u043F\u043E\u043B\u043D\u0438\u0442\u0435 \u0432\u0441\u0435 \u0442\u0440\u044E\u043A\u0438",
    en: "Perform all tricks"
  },
  "reward.skinUnlocked": {
    ru: "\u0413\u0415\u0420\u041E\u0419 \u041E\u0422\u041A\u0420\u042B\u0422!",
    en: "Hero Unlocked!"
  },
  "reward.card.default": {
    ru: "{0} \u0438\u0437 {1} \u0437\u0432\u0451\u0437\u0434. {2}: \u0435\u0449\u0451 \u0437\u0430\u043A\u0440\u044B\u0442.",
    en: "{0} of {1} stars. {2}: locked."
  },
  "reward.card.ready": {
    ru: "{0} \u0438\u0437 {1} \u0437\u0432\u0451\u0437\u0434. {2}: \u043C\u043E\u0436\u043D\u043E \u0437\u0430\u0431\u0440\u0430\u0442\u044C.",
    en: "{0} of {1} stars. {2}: ready to claim."
  },
  "reward.card.claimed": {
    ru: "{0} \u0438\u0437 {1} \u0437\u0432\u0451\u0437\u0434. {2}: \u043F\u043E\u043B\u0443\u0447\u0435\u043D.",
    en: "{0} of {1} stars. {2}: claimed."
  },
  "reward.case.Basic": {
    ru: "\u041E\u0431\u044B\u0447\u043D\u044B\u0439 \u043A\u0435\u0439\u0441",
    en: "Basic case"
  },
  "reward.case.Premium": {
    ru: "\u041F\u0440\u0435\u043C\u0438\u0443\u043C-\u043A\u0435\u0439\u0441",
    en: "Premium case"
  },
  "reward.case.Premium Plus": {
    ru: "\u041F\u0440\u0435\u043C\u0438\u0443\u043C-\u043F\u043B\u044E\u0441 \u043A\u0435\u0439\u0441",
    en: "Premium Plus case"
  },
  "reward.ad.coins": {
    ru: "\u0423\u0434\u0432\u043E\u0438\u0442\u044C \u043C\u043E\u043D\u0435\u0442\u044B \u0437\u0430 \u043F\u0440\u043E\u0441\u043C\u043E\u0442\u0440 \u0440\u0435\u043A\u043B\u0430\u043C\u044B",
    en: "Double the coins by watching an ad"
  },
  "reward.ad.blueprints": {
    ru: "\u0423\u0434\u0432\u043E\u0438\u0442\u044C \u0447\u0435\u0440\u0442\u0435\u0436\u0438 \u0437\u0430 \u043F\u0440\u043E\u0441\u043C\u043E\u0442\u0440 \u0440\u0435\u043A\u043B\u0430\u043C\u044B",
    en: "Double the blueprints by watching an ad"
  },
  "reward.hint": {
    ru: "\u041E\u0441\u0442\u0430\u043B\u043E\u0441\u044C \u0447\u0435\u0440\u0442\u0435\u0436\u0435\u0439 \u0434\u043E \u044D\u0442\u043E\u0433\u043E \u0433\u0435\u0440\u043E\u044F: {0}.",
    en: "Collect {0} more Hero Blueprints to unlock this Hero."
  },
  "reward.readyCases": {
    ru: "\u0413\u043E\u0442\u043E\u0432\u044B\u0445 \u043A\u0435\u0439\u0441\u043E\u0432",
    en: "Cases ready"
  },
  "case.hint": {
    ru: "\u0417\u0430\u0440\u0430\u0431\u0430\u0442\u044B\u0432\u0430\u0439\u0442\u0435 {0}, \u043E\u0442\u043A\u0440\u044B\u0432\u0430\u0439\u0442\u0435 \u043A\u0435\u0439\u0441\u044B \u0438 \u043F\u043E\u043B\u0443\u0447\u0430\u0439\u0442\u0435 \u043D\u043E\u0432\u044B\u0445 \u0433\u0435\u0440\u043E\u0435\u0432.",
    en: "Earn {0} to open Cases and unlock new Heroes."
  },
  "prefs.audio": {
    ru: "\u0410\u0423\u0414\u0418\u041E",
    en: "AUDIO"
  },
  "prefs.graphics": {
    ru: "\u0413\u0420\u0410\u0424\u0418\u041A\u0410",
    en: "GRAPHICS"
  },
  "prefs.privacy": {
    ru: "\u041D\u0410\u0421\u0422\u0420\u041E\u0419\u041A\u0418 \u041A\u041E\u041D\u0424\u0418\u0414\u0415\u041D\u0426\u0418\u0410\u041B\u042C\u041D\u041E\u0421\u0422\u0418",
    en: "PRIVACY OPTIONS"
  },
  "prefs.policy": {
    ru: "\u041F\u043E\u043B\u0438\u0442\u0438\u043A\u0430 \u043A\u043E\u043D\u0444\u0438\u0434\u0435\u043D\u0446\u0438\u0430\u043B\u044C\u043D\u043E\u0441\u0442\u0438",
    en: "Privacy Policy"
  },
  "prefs.terms": {
    ru: "\u0423\u0441\u043B\u043E\u0432\u0438\u044F \u043F\u043E\u043B\u044C\u0437\u043E\u0432\u0430\u043D\u0438\u044F",
    en: "Terms of Use"
  },
  "prefs.notificationsOn": {
    ru: "\u0423\u0412\u0415\u0414\u041E\u041C\u041B\u0415\u041D\u0418\u042F: \u0412\u041A\u041B",
    en: "NOTIFICATIONS: ON"
  },
  "prefs.notificationsOff": {
    ru: "\u0423\u0412\u0415\u0414\u041E\u041C\u041B\u0415\u041D\u0418\u042F: \u0412\u042B\u041A\u041B",
    en: "NOTIFICATIONS: OFF"
  },
  "prefs.notificationsSystem": {
    ru: "\u0412\u043A\u043B\u044E\u0447\u0438\u0442\u0435 \u0443\u0432\u0435\u0434\u043E\u043C\u043B\u0435\u043D\u0438\u044F \u0432 \u043D\u0430\u0441\u0442\u0440\u043E\u0439\u043A\u0430\u0445 \u0441\u0438\u0441\u0442\u0435\u043C\u044B",
    en: "Turn on notifications in the system settings"
  },
  "prefs.accountHeading": {
    ru: "\u0410\u043A\u043A\u0430\u0443\u043D\u0442",
    en: "Account"
  },
  "prefs.accountStateOn": {
    ru: "\u041F\u043E\u0434\u043A\u043B\u044E\u0447\u0435\u043D\u043E",
    en: "Connected"
  },
  "prefs.accountStateOff": {
    ru: "\u041D\u0435 \u043F\u043E\u0434\u043A\u043B\u044E\u0447\u0435\u043D\u043E",
    en: "Not connected"
  },
  "prefs.accountStateChecking": {
    ru: "\u041F\u0440\u043E\u0432\u0435\u0440\u044F\u0435\u043C\u2026",
    en: "Checking\u2026"
  },
  "prefs.accountStateFailed": {
    ru: "\u041E\u0448\u0438\u0431\u043A\u0430",
    en: "Error"
  },
  "prefs.accountConnect": {
    ru: "\u041F\u041E\u0414\u041A\u041B\u042E\u0427\u0418\u0422\u042C",
    en: "CONNECT"
  },
  "prefs.accountRetry": {
    ru: "\u041F\u043E\u0432\u0442\u043E\u0440\u0438\u0442\u044C",
    en: "Try again"
  },
  "prefs.nekkiRelogin": {
    ru: "\u0412\u043E\u0439\u0442\u0438 \u0441\u043D\u043E\u0432\u0430",
    en: "Sign in again"
  },
  "prefs.accountConnected": {
    ru: "{0}: \u043F\u043E\u0434\u043A\u043B\u044E\u0447\u0435\u043D\u043E",
    en: "{0}: connected"
  },
  "prefs.accountDisconnect": {
    ru: "\u041E\u0422\u041A\u041B\u042E\u0427\u0418\u0422\u042C",
    en: "DISCONNECT"
  },
  "prefs.nekkiStateLost": {
    ru: "\u0412\u0445\u043E\u0434 \u0443\u0441\u0442\u0430\u0440\u0435\u043B",
    en: "Sign-in expired"
  },
  "prefs.nekkiStateForeign": {
    ru: "\u0414\u0440\u0443\u0433\u043E\u0439 \u043F\u0440\u043E\u0433\u0440\u0435\u0441\u0441",
    en: "Other progress"
  },
  "prefs.nekkiForeign": {
    ru: "Nekki ID \u043F\u0440\u0438\u0432\u044F\u0437\u0430\u043D \u043A \u0434\u0440\u0443\u0433\u043E\u043C\u0443 \u043F\u0440\u043E\u0433\u0440\u0435\u0441\u0441\u0443",
    en: "Nekki ID belongs to another progress"
  },
  "prefs.nekkiUnlink": {
    ru: "\u041E\u0422\u0412\u042F\u0417\u0410\u0422\u042C",
    en: "UNLINK"
  },
  "account.methodTitle": {
    ru: "\u0412\u041E\u0419\u0422\u0418 \u0412 NEKKI ID",
    en: "SIGN IN TO NEKKI ID"
  },
  "account.methodEmail": {
    ru: "\u041F\u041E\u0427\u0422\u0410",
    en: "EMAIL"
  },
  "account.methodGoogle": {
    ru: "GOOGLE",
    en: "GOOGLE"
  },
  "account.methodApple": {
    ru: "APPLE",
    en: "APPLE"
  },
  "account.waitTitle": {
    ru: "\u0417\u0430\u0432\u0435\u0440\u0448\u0438\u0442\u0435 \u0432\u0445\u043E\u0434 \u0432 \u0431\u0440\u0430\u0443\u0437\u0435\u0440\u0435",
    en: "Finish signing in in your browser"
  },
  "account.cancel": {
    ru: "\u041E\u0422\u041C\u0415\u041D\u0410",
    en: "CANCEL"
  },
  "account.unlinkTitle": {
    ru: "\u041E\u0442\u0432\u044F\u0437\u0430\u0442\u044C Nekki ID?",
    en: "Unlink Nekki ID?"
  },
  "account.unlinkBody": {
    ru: "\u041F\u0440\u043E\u0433\u0440\u0435\u0441\u0441 \u043E\u0441\u0442\u0430\u043D\u0435\u0442\u0441\u044F \u043D\u0430 \u044D\u0442\u043E\u043C \u0443\u0441\u0442\u0440\u043E\u0439\u0441\u0442\u0432\u0435. \u0410\u043A\u043A\u0430\u0443\u043D\u0442 \u043F\u0435\u0440\u0435\u0441\u0442\u0430\u043D\u0435\u0442 \u0435\u0433\u043E \u043E\u0442\u043A\u0440\u044B\u0432\u0430\u0442\u044C, \u043F\u043E\u043A\u0430 \u0432\u044B \u0441\u043D\u043E\u0432\u0430 \u043D\u0435 \u0432\u043E\u0439\u0434\u0451\u0442\u0435 \u0432 \u043D\u0435\u0433\u043E \u0432 \u0438\u0433\u0440\u0435",
    en: "The progress stays on this device. The account will stop opening it until you sign in to it in the game again"
  },
  "account.unlinkFailed": {
    ru: "\u041D\u0435 \u0443\u0434\u0430\u043B\u043E\u0441\u044C \u043E\u0442\u0432\u044F\u0437\u0430\u0442\u044C. \u0410\u043A\u043A\u0430\u0443\u043D\u0442 \u043E\u0442\u043A\u043B\u044E\u0447\u0451\u043D \u043D\u0430 \u044D\u0442\u043E\u043C \u0443\u0441\u0442\u0440\u043E\u0439\u0441\u0442\u0432\u0435",
    en: "Could not unlink. The account is disconnected on this device"
  },
  "progress.remember": {
    ru: "\u0417\u0430\u043F\u043E\u043C\u043D\u0438\u0442\u044C \u043C\u043E\u0439 \u0432\u044B\u0431\u043E\u0440",
    en: "Remember my choice"
  },
  "push.reminders": {
    ru: "\u041D\u0430\u043F\u043E\u043C\u0438\u043D\u0430\u043D\u0438\u044F",
    en: "Reminders"
  },
  "push.news": {
    ru: "\u041D\u043E\u0432\u043E\u0441\u0442\u0438",
    en: "News"
  },
  "push.challenge": {
    ru: "\u041D\u043E\u0432\u043E\u0435 \u0438\u0441\u043F\u044B\u0442\u0430\u043D\u0438\u0435 \u2014 \u043D\u0430\u0431\u0435\u0440\u0438\u0442\u0435 \u0442\u0440\u0438 \u0437\u0432\u0435\u0437\u0434\u044B!",
    en: "New challenge: get three stars!"
  },
  "prefs.support": {
    ru: "\u041F\u041E\u0414\u0414\u0415\u0420\u0416\u041A\u0410",
    en: "CONTACT US"
  },
  "update.title": {
    ru: "\u041F\u0420\u0415\u0414\u0423\u041F\u0420\u0415\u0416\u0414\u0415\u041D\u0418\u0415",
    en: "WARNING"
  },
  "update.body": {
    ru: `\u041F\u043E\u0436\u0430\u043B\u0443\u0439\u0441\u0442\u0430, \u043E\u0431\u043D\u043E\u0432\u0438\u0442\u0435 \u043F\u0440\u0438\u043B\u043E\u0436\u0435\u043D\u0438\u0435.

\u0415\u0441\u043B\u0438 \u043E\u0431\u043D\u043E\u0432\u043B\u0435\u043D\u0438\u044F \u043D\u0435\u0442 \u0432 \u043C\u0430\u0433\u0430\u0437\u0438\u043D\u0435, \u043D\u0435 \u043F\u0435\u0440\u0435\u0436\u0438\u0432\u0430\u0439\u0442\u0435: \u043E\u043D\u043E \u043F\u043E\u044F\u0432\u0438\u0442\u0441\u044F \u0432 \u0442\u0435\u0447\u0435\u043D\u0438\u0435 \u0447\u0430\u0441\u0430.`,
    en: `Please update the game.

If there's no update in the app store, please try again in an hour.`
  },
  "update.button": {
    ru: "\u0417\u0410\u0413\u0420\u0423\u0417\u0418\u0422\u042C",
    en: "DOWNLOAD"
  },
  "legacy.title": {
    ru: "Vector \u043E\u0431\u043D\u043E\u0432\u0438\u043B\u0441\u044F",
    en: "Vector has been updated"
  },
  "legacy.body": {
    ru: "\u0414\u043E\u0431\u0440\u043E \u043F\u043E\u0436\u0430\u043B\u043E\u0432\u0430\u0442\u044C \u0432 \u043D\u043E\u0432\u0443\u044E \u0432\u0435\u0440\u0441\u0438\u044E! \u0412\u0430\u0448 \u043F\u0440\u043E\u0433\u0440\u0435\u0441\u0441 \u0438\u0437 \u043F\u0440\u0435\u0436\u043D\u0435\u0439 \u0438\u0433\u0440\u044B \u043F\u0435\u0440\u0435\u043D\u0435\u0441\u0451\u043D.",
    en: "Welcome to the new version! Your progress from the previous game has been carried over."
  },
  "legacy.button": {
    ru: "\u041F\u0440\u043E\u0434\u043E\u043B\u0436\u0438\u0442\u044C",
    en: "Continue"
  },
  "maintenance.title": {
    ru: "\u0422\u0415\u0425\u041D\u0418\u0427\u0415\u0421\u041A\u0418\u0415 \u0420\u0410\u0411\u041E\u0422\u042B",
    en: "MAINTENANCE"
  },
  "maintenance.body": {
    ru: "\u0412 \u0438\u0433\u0440\u0435 \u0438\u0434\u0443\u0442 \u0442\u0435\u0445\u043D\u0438\u0447\u0435\u0441\u043A\u0438\u0435 \u0440\u0430\u0431\u043E\u0442\u044B. \u041F\u043E\u0436\u0430\u043B\u0443\u0439\u0441\u0442\u0430, \u0437\u0430\u0439\u0434\u0438\u0442\u0435 \u043F\u043E\u0437\u0436\u0435.",
    en: "The game is under maintenance. Please come back later."
  },
  "maintenance.until": {
    ru: "\u0412 \u0438\u0433\u0440\u0435 \u0432\u0435\u0434\u0443\u0442\u0441\u044F \u0442\u0435\u0445\u043D\u0438\u0447\u0435\u0441\u043A\u0438\u0435 \u0440\u0430\u0431\u043E\u0442\u044B. \u0412\u044B \u0441\u043C\u043E\u0436\u0435\u0442\u0435 \u0437\u0430\u0439\u0442\u0438 \u0432 \u0438\u0433\u0440\u0443 \u0447\u0435\u0440\u0435\u0437 {0}.",
    en: "Game maintenance under way. You'll be able to play the game in {0}."
  },
  "maintenance.button": {
    ru: "\u041F\u0420\u041E\u0412\u0415\u0420\u0418\u0422\u042C",
    en: "CHECK"
  },
  "prefs.graphicsAuto": {
    ru: "\u0410\u0432\u0442\u043E",
    en: "Auto"
  },
  "prefs.graphicsHigh": {
    ru: "\u0412\u044B\u0441\u043E\u043A\u043E\u0435",
    en: "High"
  },
  "prefs.graphicsMedium": {
    ru: "\u0421\u0440\u0435\u0434\u043D\u0435\u0435",
    en: "Medium"
  },
  "prefs.graphicsLow": {
    ru: "\u041D\u0438\u0437\u043A\u043E\u0435",
    en: "Low"
  },
  "prefs.controls": {
    ru: "\u0423\u043F\u0440\u0430\u0432\u043B\u0435\u043D\u0438\u0435",
    en: "Controls"
  },
  "inputApi.keys": {
    ru: "\u041A\u043B\u0430\u0432\u0438\u0448\u0438",
    en: "Keyboard"
  },
  "inputApi.swipe": {
    ru: "\u0421\u0432\u0430\u0439\u043F\u044B",
    en: "Swipes"
  },
  "inputApi.pad": {
    ru: "\u041A\u043D\u043E\u043F\u043A\u0438",
    en: "Buttons"
  },
  "inputApi.tipText.keys": {
    ru: "W, S, A, D \u2014 \u043F\u0440\u044B\u0436\u043E\u043A, \u043F\u043E\u0434\u043A\u0430\u0442, \u0440\u0430\u0437\u0432\u043E\u0440\u043E\u0442, \u0443\u0441\u043A\u043E\u0440\u0435\u043D\u0438\u0435; Q \u2014 \u0442\u0440\u044E\u043A",
    en: "W, S, A, D \u2014 jump, slide, turn, speed up; Q \u2014 trick"
  },
  "inputApi.tipText.swipe": {
    ru: "\u041F\u0440\u043E\u0432\u0435\u0434\u0438\u0442\u0435 \u043F\u043E \u044D\u043A\u0440\u0430\u043D\u0443: \u0432\u0432\u0435\u0440\u0445 \u2014 \u043F\u0440\u044B\u0436\u043E\u043A, \u0432\u043D\u0438\u0437 \u2014 \u043F\u043E\u0434\u043A\u0430\u0442, \u043D\u0430\u0437\u0430\u0434 \u2014 \u0440\u0430\u0437\u0432\u043E\u0440\u043E\u0442",
    en: "Swipe the screen: up \u2014 jump, down \u2014 slide, back \u2014 turn around"
  },
  "inputApi.tipText.pad": {
    ru: "\u041A\u043D\u043E\u043F\u043A\u0438 \u043F\u043E\u0432\u0435\u0440\u0445 \u043A\u0430\u0434\u0440\u0430: \u043E\u043D\u0438 \u0436\u0435 \u0437\u0430\u0436\u0438\u0433\u0430\u044E\u0442\u0441\u044F, \u043A\u043E\u0433\u0434\u0430 \u0435\u0441\u0442\u044C \u0447\u0442\u043E \u043D\u0430\u0436\u0430\u0442\u044C",
    en: "On-screen buttons; they light up when there is something to press"
  },
  loading: {
    ru: "\u0417\u0430\u0433\u0440\u0443\u0437\u043A\u0430...",
    en: "Loading..."
  },
  "loading.ui": {
    ru: "\u0418\u043D\u0442\u0435\u0440\u0444\u0435\u0439\u0441",
    en: "Interface"
  },
  "loading.moves": {
    ru: "\u0414\u0432\u0438\u0436\u0435\u043D\u0438\u044F",
    en: "Animations"
  },
  "loading.images": {
    ru: "\u041A\u0430\u0440\u0442\u0438\u043D\u043A\u0438",
    en: "Images"
  },
  "loading.poses": {
    ru: "\u041F\u043E\u0437\u044B",
    en: "Poses"
  },
  "loading.sound": {
    ru: "\u0417\u0432\u0443\u043A\u0438",
    en: "Sounds"
  },
  "loading.heroSound": {
    ru: "\u0417\u0432\u0443\u043A\u0438 \u0433\u0435\u0440\u043E\u044F",
    en: "Hero sounds"
  },
  "loading.music": {
    ru: "\u041C\u0443\u0437\u044B\u043A\u0430",
    en: "Music"
  },
  percent: {
    ru: "{0}\xA0%",
    en: "{0}%"
  },
  "pause.title": {
    ru: "\u041F\u0430\u0443\u0437\u0430",
    en: "Paused"
  },
  "pause.resumeIt": {
    ru: "\u041F\u0440\u043E\u0434\u043E\u043B\u0436\u0438\u0442\u044C",
    en: "Resume"
  },
  "pause.fromStart": {
    ru: "\u0421\u043D\u0430\u0447\u0430\u043B\u0430",
    en: "Start over"
  },
  "pause.levels": {
    ru: "\u041C\u0435\u043D\u044E",
    en: "Menu"
  },
  "pause.toEditor": {
    ru: "\u0412 \u0440\u0435\u0434\u0430\u043A\u0442\u043E\u0440",
    en: "Editor"
  },
  "pause.sound": {
    ru: "\u0417\u0432\u0443\u043A",
    en: "Sound"
  },
  "pause.music": {
    ru: "\u041C\u0443\u0437\u044B\u043A\u0430",
    en: "Music"
  },
  "pause.soundOn": {
    ru: "\u0417\u0432\u0443\u043A \u0432\u043A\u043B\u044E\u0447\u0451\u043D",
    en: "Sound on"
  },
  "pause.soundOff": {
    ru: "\u0417\u0432\u0443\u043A \u0432\u044B\u043A\u043B\u044E\u0447\u0435\u043D",
    en: "Sound off"
  },
  "pause.deathCount": {
    ru: "\u041F\u0430\u0434\u0435\u043D\u0438\u0439",
    en: "Falls"
  },
  exit: {
    ru: "\u0412\u044B\u0445\u043E\u0434",
    en: "Quit"
  },
  "exit.button": {
    ru: "\u0412\u044B\u0439\u0442\u0438 \u0438\u0437 \u0438\u0433\u0440\u044B",
    en: "Quit the game"
  },
  "exit.confirm": {
    ru: "\u0412\u044B\u0439\u0442\u0438 \u0438\u0437 \u0438\u0433\u0440\u044B?",
    en: "Quit the game?"
  },
  "tipText.or": {
    ru: "\u0438\u043B\u0438",
    en: "or"
  }
};
let n = "en";

function u() {
  n = f()
}
async function T() {
  try {
    await d(), u(), await m("web"), c()
  } catch {}
  try {
    p(() => {
      u(), c()
    })
  } catch {}
  return n
}

function b(e, ...r) {
  if (w()) return e;
  const t = k[e],
    a = v("web"),
    i = a && Object.hasOwn(a, e) ? a[e] : null;
  if (i == null && !t) return e;
  let o = i ?? t[n] ?? t.en ?? e;
  for (const [l, h] of r.entries()) o = o.replaceAll(`{${l}}`, String(h));
  return o
}
const R = () => n,
  s = new Set;

function C(e) {
  return s.add(e), () => s.delete(e)
}

function c() {
  for (const e of [...s]) try {
    e(n)
  } catch {}
}
const O = T();
export {
  k as WORDS, R as currentLang, T as isDone, C as onWordsChange, b as phrase, O as ready
};
