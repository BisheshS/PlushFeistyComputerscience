// Source of truth: Flip/Features/You/Legal/LegalDocument.swift in the app repo.
// Text must match the in-app copy word for word. Do not paraphrase.
import { FLIP_SUPPORT_EMAIL } from './flip'

export type LegalDoc = {
  title: string
  lastUpdated: string
  intro: string
  sections: { heading: string; body: string[] }[]
}

export const flipPrivacy: LegalDoc = {
  title: "Privacy Policy",
  lastUpdated: "Last updated: 9 December 2026",
  intro: "Flip is built so your urges never leave your phone. We don't run servers, we don't have accounts, and we don't collect your data. Here's exactly what that means.",
  sections: [
    {
      heading: "WHAT WE COLLECT",
      body: [
        "Almost nothing. Flip has no sign-up, no advertising and no tracking. The one exception is RevenueCat, a service that confirms subscriptions. When you open Flip, the app contacts RevenueCat to sync your purchase status. It sends a random, anonymous app user ID, your device identifier for vendors (IDFV) and your purchase history. As you go through setup, the app also tells RevenueCat the furthest setup screen you reached, for example \"your plan\" or \"paywall\". It also sends simple usage counts: how many flips you did, how many of them you beat, gave in to or stopped early, on how many days you used Flip, the day of your first and last flip, how many habits you track, how often you swapped a card, asked for cards that fit where you are or tapped Share, how often you opened the app and the paywall, which plan you tapped or picked, how many seconds you spent in setup, on the setup report and on the paywall, whether prices loaded, whether you scrolled the paywall or saw the newcomer offer, how your first try-out card ended, how often you opened your progress, your full list of wins, your reports and our reminders, how often you set, changed, removed or redeemed a reward goal, how often you answered or skipped the questions after a card or said an urge was still there, how often you let go of the card before it flipped, how often the craving screen showed or you tapped Show my day, how many heads-up reminders were set and tapped, how often your first card came from what works for you, whether your plan was written by the on-device model or a fixed template and whether you saw it, how often you used Tell Flip, whether the on-device model or a fixed word list read it and how often it showed its help-line sheet, whether you added a widget, and whether reminders are on. If you turn off a free trial, Flip may ask why; your answer is sent only if you tap one. It does not get your name, email or Apple ID. It does not get your setup answers, habit names, triggers, urge ratings, reward goal names or prices, your plan or anything you type. This data is not used for ads or tracking. We use it to see how many people subscribe, where people stop in setup and how much Flip gets used.",
      ],
    },
    {
      heading: "WHAT'S STORED ON YOUR IPHONE",
      body: [
        "To work, Flip saves the following on this device only: the habits you add and their cost, daily count and time settings; each urge you log (when it started, how strong it felt before and after, what set it off, which card you did, reps or time completed, and the outcome); your answers from setup (fitness level, where you usually are, goals, danger-zone times, triggers and how strong your urges usually are); your reward goals (name, price and the day you redeemed it); your missions, XP and streak settings.",
        "This data sits in Flip's private storage on your iPhone. Flip's widgets read the same storage so they can show your stats. Nobody else, including us, can see it.",
        "If you back up your iPhone to iCloud or a computer, Apple includes app data like this in that backup, under your control and Apple's backup terms.",
      ],
    },
    {
      heading: "DONE ON YOUR IPHONE",
      body: [
        "Your forecast of hard times, what works for you and your plan are worked out on your iPhone from what you tell Flip and the urges you log. Nothing is sent to work them out.",
        "What you type in Tell Flip and the text of your plan stay on your iPhone. Flip does not save them and does not send them anywhere.",
        "Where your iPhone supports it, Flip reads and writes these with Apple's on-device model. No data is sent to Apple or to us for this. Otherwise Flip uses a fixed template and word list on the iPhone.",
      ],
    },
    {
      heading: "PURCHASES",
      body: [
        "Flip Pro is bought through Apple. Apple handles your payment details; we never see them. The app only receives a yes/no confirmation from Apple that your purchase is active, and checks it on your device.",
        "Purchase status checks go through RevenueCat (revenuecat.com). Their privacy policy covers that service.",
      ],
    },
    {
      heading: "PERMISSIONS FLIP MAY ASK FOR",
      body: [
        "Notifications — to remind you before your danger zone, and to give you a heads-up before a hard time Flip sees in your own log. Both are local notifications scheduled on your iPhone; nothing is sent from a server. You can turn the heads-up off in You › Reminders.",
        "If you start a free trial of Flip Pro, Flip may also send one reminder 2 days before the trial ends. It is scheduled on your iPhone and no data leaves your phone.",
        "Motion & Fitness — to count steps during walking challenges. Step counts are read on your device and only the total for that challenge is saved.",
        "Photos (add only) — to save a share card when you tap Save. Flip can't see your photo library.",
        "You can change any of these in the Settings app at any time.",
      ],
    },
    {
      heading: "SHARING",
      body: [
        "Flip only shares something when you tap Share. You choose the app and the people. Share cards contain the stats shown on the card; exported data files contain everything listed above.",
      ],
    },
    {
      heading: "CRASH REPORTS",
      body: [
        "If you've chosen to share analytics with app developers in your iPhone's Settings, Apple may send us anonymous crash reports. They don't include your Flip data. You can turn this off in Settings › Privacy & Security › Analytics & Improvements.",
      ],
    },
    {
      heading: "YOUR CONTROL",
      body: [
        "Export: You › Export my data gives you a complete copy as a JSON file.",
        "Delete: You › Delete all data permanently erases everything Flip has stored. Deleting the app does the same.",
      ],
    },
    {
      heading: "CHILDREN",
      body: [
        "Flip isn't directed at children under 13 and we don't knowingly collect anyone's data — including theirs.",
      ],
    },
    {
      heading: "CHANGES",
      body: [
        "If this policy changes, the new version will appear here with a new date. We'll never start collecting your data without asking first.",
      ],
    },
    {
      heading: "CONTACT",
      body: [
        `Questions? Email ${FLIP_SUPPORT_EMAIL}.`,
      ],
    },
  ],
}

export const flipTerms: LegalDoc = {
  title: "Terms of Use",
  lastUpdated: "Last updated: 28 September 2026",
  intro: "These terms cover your use of Flip. By using the app you agree to them. They sit alongside Apple's Standard Licensed Application End User License Agreement, which also applies.",
  sections: [
    {
      heading: "NOT MEDICAL ADVICE",
      body: [
        "Flip is a self-help and fitness tool. It is not a medical device and doesn't diagnose, treat or cure any condition, including addiction or dependence.",
        "Nothing in Flip is medical, psychological or financial advice.",
        "If you're trying to quit a substance such as nicotine or alcohol, talk to a doctor or pharmacist — some substances, especially alcohol, can be dangerous to stop suddenly. If you're in crisis or feel unsafe, contact your local emergency number.",
      ],
    },
    {
      heading: "EXERCISE SAFELY",
      body: [
        "Challenge cards include physical exercise, breathing exercises and cold water. Only do what's safe for you. Check with a doctor before starting if you have a heart, lung, joint or blood-pressure condition, are pregnant, or haven't exercised in a while.",
        "Stop straight away if you feel pain, dizziness, faintness or shortness of breath. Skip any card that doesn't suit where you are or how you feel — you can always reroll.",
      ],
    },
    {
      heading: "NUMBERS ARE ESTIMATES",
      body: [
        "Money kept, time reclaimed, projections and urge-drop figures are estimates calculated from what you enter and log. They're there to motivate you, not to be exact. Projections are labelled as projected.",
      ],
    },
    {
      heading: "FLIP PRO SUBSCRIPTIONS",
      body: [
        "Flip Pro is available as a monthly or yearly subscription, or a one-time lifetime purchase. Prices are shown in the app before you buy.",
        "Payment is charged to your Apple Account when you confirm. Subscriptions renew automatically unless you cancel at least 24 hours before the end of the current period; renewal is charged within 24 hours before the period ends.",
        "If you start a free trial, you'll be charged when it ends unless you cancel before then. Any unused part of a trial is forfeited when you buy a subscription.",
        "Manage or cancel any time in Settings › Apple Account › Subscriptions. Refunds are handled by Apple under its policies.",
      ],
    },
    {
      heading: "YOUR DATA",
      body: [
        "Your data stays on your device (see the Privacy Policy). Because we don't keep a copy, we can't recover it if you delete the app or your data. Use Export my data to keep a backup.",
      ],
    },
    {
      heading: "FAIR USE",
      body: [
        "Don't reverse-engineer, resell or misuse the app. The Flip name, design and content belong to the developer.",
      ],
    },
    {
      heading: "NO WARRANTY; LIMITATION OF LIABILITY",
      body: [
        "Flip is provided \"as is\". To the extent the law allows, we don't guarantee it will be error-free or produce any particular result, and we aren't liable for any injury, loss or damage arising from your use of the app or its challenges. Nothing here limits rights you have under consumer law that can't be excluded.",
      ],
    },
    {
      heading: "CHANGES",
      body: [
        "We may update these terms; the new version will appear here with a new date. Continuing to use Flip means you accept them.",
      ],
    },
    {
      heading: "CONTACT",
      body: [
        `Questions? Email ${FLIP_SUPPORT_EMAIL}.`,
      ],
    },
  ],
}
