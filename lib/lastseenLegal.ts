// Detective Chat (iOS game by puchka) Privacy Policy and Terms of Use.
// Every data fact here was checked against the app code in ~/Projects/lastseen-app (2026-12-01):
// LastSeen/Analytics/Analytics.swift, LastSeen/Monetization/StoreModel.swift + StoreCatalog.swift,
// LastSeen/Player/PlayerProfile.swift, LastSeen/Features/Home/SettingsView.swift, project.yml.
// If the app starts to send anything new, update this file first.
import type { LegalDoc } from './flipLegal'
import { LASTSEEN_SUPPORT_EMAIL } from './lastseen'

export const lastseenPrivacy: LegalDoc = {
  title: "Privacy Policy",
  lastUpdated: "Last updated: 23 December 2026",
  intro: "Detective Chat is a murder-mystery game told as a text chat. It has no account and no sign-in, and it shows no ads. Your progress stays on your iPhone. The app sends a small amount of anonymous data to two services: RevenueCat, for purchases, and TelemetryDeck, for anonymous usage counts. If you turn on Game Center leaderboards in Settings, your times and scores also go to Apple's Game Center. This page lists exactly what each one gets.",
  sections: [
    {
      heading: "NO ACCOUNT, NO NAME SENT",
      body: [
        "You don't sign up or sign in. We never ask for your email, phone number or Apple ID.",
        "The detective name you type is saved only on your iPhone. People in the cases use it in the chat. It is never sent to us, to RevenueCat or to TelemetryDeck.",
      ],
    },
    {
      heading: "WHAT'S STORED ON YOUR IPHONE",
      body: [
        "Detective Chat saves these on this device only, in the app's private storage: your detective name and play mode (Easy, Normal or Hard); your progress in each case (messages read, puzzles solved, tries, hints and time); your Daily Quick Case results and day streak; your Training Room drills and streak; your case-hint balance; and your settings (reading speed, haptics).",
        "Nobody else, including us, can see this data. If you back up your iPhone to iCloud or a computer, Apple includes app data like this in that backup, under your control and Apple's backup terms.",
      ],
    },
    {
      heading: "PURCHASES (REVENUECAT)",
      body: [
        "Detective Chat Pro and hint packs are bought through Apple. Apple handles your payment; we never see your card or Apple ID.",
        "The app uses RevenueCat (revenuecat.com) to check what you bought and to restore purchases. RevenueCat receives: a random, anonymous app user ID that RevenueCat creates; your device identifier for vendors (IDFV, an ID Apple gives each developer, not the advertising ID); your App Store country; your purchase and subscription history and status from Apple; and when one of our Pro screens is shown, and why it opened.",
        "This data is not linked to your name or contact details, and it is not used for ads or tracking. We use it to unlock Pro and to see how many people subscribe. RevenueCat's privacy policy is at https://www.revenuecat.com/privacy.",
      ],
    },
    {
      heading: "ANONYMOUS USAGE COUNTS (TELEMETRYDECK)",
      body: [
        "To learn which puzzles are too hard and where people stop, the app sends anonymous usage signals to TelemetryDeck (telemetrydeck.com), a privacy-focused analytics service.",
        "The signals are: app opened; onboarding steps and the play mode you choose or change; case started and finished (case, time, hints used, rank); puzzle opened and solved (puzzle, case, tries, whether a hint was used, time); hint used; Training drill done (drill and level); Daily Quick Case opened, solved and shared (number, level, tries, time, streak); share button tapped; paywall shown and closed (and why it opened); the preview of the next case shown, continued or closed (which case); Evidence Locker puzzle opened and solved (number, level, type, tries, time); when the app asks Apple to show its rating prompt; purchase started, done, cancelled or failed (which product); and Restore Purchases tapped. Each signal also carries the paywall version you saw, so we can compare paywall designs.",
        "TelemetryDeck's code also adds technical details to each signal: app version and build, iPhone model, iOS version, language, region and time zone, display and accessibility settings, and a random session ID.",
        "The signals never contain your detective name or anything you type. Instead of a name, the app sends an anonymous ID: your IDFV, hashed (scrambled one way) on your iPhone. TelemetryDeck hashes it again with a secret key on its server, so the result can't be turned back into your device ID. TelemetryDeck says it never stores IP addresses and doesn't use data for advertising, tracking or profiling. TelemetryDeck's privacy policy is at https://telemetrydeck.com/privacy.",
      ],
    },
    {
      heading: "GAME CENTER (OPTIONAL)",
      body: [
        "Leaderboards are off until you turn them on in Settings. If you do, the app sends your puzzle times and scores to Apple's Game Center under your own Game Center name, and other players can see them. Your detective name is never sent.",
        "You can turn this off again in the app's Settings. Apple keeps scores that were already sent, under your Game Center account and Apple's privacy policy at https://www.apple.com/legal/privacy/.",
      ],
    },
    {
      heading: "NO ADS, NO TRACKING",
      body: [
        "Detective Chat has no ads and no advertising SDKs. It doesn't use the advertising identifier (IDFA), it doesn't ask for permission to track you, and it doesn't track you across other companies' apps or websites. We don't sell or share your data with data brokers.",
        "Apart from RevenueCat and TelemetryDeck, the app contains no third-party code that sends data.",
      ],
    },
    {
      heading: "SHARING",
      body: [
        "When you tap Share result, the app opens Apple's share sheet with a short text: the case or Quick Case, an emoji grid, your time, hints and rank. It never includes your detective name or the answer. You choose where it goes.",
      ],
    },
    {
      heading: "CRASH REPORTS",
      body: [
        "If you've chosen to share analytics with app developers in your iPhone's Settings, Apple may send us anonymous crash reports. You can turn this off in Settings › Privacy & Security › Analytics & Improvements.",
      ],
    },
    {
      heading: "YOUR CONTROL",
      body: [
        "Settings › Erase all progress deletes your case progress, Daily Quick Case results and Training Room progress from this iPhone. To change or remove your detective name, edit the Name field in Settings. Deleting the app removes everything it stored on your iPhone.",
        "The usage signals and purchase records described above are anonymous, so we can't find them by your name. If you have a question about them, email us.",
      ],
    },
    {
      heading: "CHILDREN",
      body: [
        "Detective Chat contains fictional murder themes and isn't directed at children under 13. We don't knowingly collect personal data from anyone, including children.",
      ],
    },
    {
      heading: "CHANGES",
      body: [
        "If this policy changes, the new version will appear here with a new date. If the app starts to collect a new kind of data, we will update this page before that version is released.",
      ],
    },
    {
      heading: "CONTACT",
      body: [
        `Questions? Email ${LASTSEEN_SUPPORT_EMAIL}. Detective Chat is made by puchka.`,
      ],
    },
  ],
}

export const lastseenTerms: LegalDoc = {
  title: "Terms of Use",
  lastUpdated: "Last updated: 1 December 2026",
  intro: "These terms cover your use of Detective Chat, a game by puchka. By using the app you agree to them. They sit on top of Apple's Standard Licensed Application End User License Agreement (https://www.apple.com/legal/internet-services/itunes/dev/stdeula/), which also applies. If the two disagree, these terms apply only where the law allows.",
  sections: [
    {
      heading: "IT'S FICTION",
      body: [
        "Detective Chat is a work of fiction. The cases, people, places, messages and events are made up. Any likeness to real people or events is by chance.",
        "The game contains fictional murder themes, deaths, lies and crimes, told through text messages and puzzles. It isn't meant for young children.",
        "The puzzles are for fun. Detective Chat is a game, not a test or a training course, and we make no claim that it changes your intelligence or any other ability.",
      ],
    },
    {
      heading: "WHAT'S FREE",
      body: [
        "Detective Chat is free to download. Free play includes Case 01, the Daily Quick Case every day, the Training Room, Easy and Normal modes, and 3 free case hints. Hints in the Training Room are always free.",
      ],
    },
    {
      heading: "DETECTIVE CHAT PRO SUBSCRIPTIONS",
      body: [
        "Detective Chat Pro unlocks every case, unlimited case hints, Hard mode and the Daily Quick Case archive. It is available as a yearly subscription ($29.99 a year) or a monthly subscription ($4.99 a month). These are US prices; prices may vary by country and currency, and the app and the App Store always show your local price before you buy.",
        "Payment is charged to your Apple Account when you confirm the purchase. A subscription renews automatically unless you cancel it at least 24 hours before the end of the current period. Your account is charged for renewal within the 24 hours before the current period ends.",
        "Manage or cancel any time in Settings › Apple Account › Subscriptions, or from Settings › Manage subscription in the app. Cancelling stops the next renewal; you keep Pro until the end of the period you paid for.",
        "To get Pro back on a new iPhone, use Settings › Restore Purchases with the same Apple Account.",
      ],
    },
    {
      heading: "HINT PACKS",
      body: [
        "A hint pack adds 10 case hints for $0.99 (US price; prices may vary by country). It is a one-time, consumable purchase, not a subscription.",
        "Your hint balance is stored only on your iPhone. Because it is consumable, Restore Purchases can't bring back hints, and they are lost if you delete the app or move to a new iPhone. Pro subscribers don't use up hints.",
      ],
    },
    {
      heading: "REFUNDS",
      body: [
        "All purchases are handled by Apple. Refunds are handled by Apple under its policies; you can request one at reportaproblem.apple.com.",
      ],
    },
    {
      heading: "YOUR DATA",
      body: [
        "Your progress stays on your device (see the Privacy Policy). We don't keep a copy, so we can't recover it if you delete the app or erase your progress.",
      ],
    },
    {
      heading: "FAIR USE",
      body: [
        "You may use Detective Chat for your own personal, non-commercial play. Don't copy, resell, reverse-engineer or misuse the app, or get around its purchases. You may share your result texts and screenshots of your own play. The Detective Chat name, cases, art, writing and design belong to puchka.",
      ],
    },
    {
      heading: "CHANGES TO THE GAME",
      body: [
        "We may add, change or remove cases and features in updates. We'll try not to remove anything Pro subscribers rely on, and we won't charge again for content you have already unlocked with an active subscription.",
      ],
    },
    {
      heading: "NO WARRANTY; LIMITATION OF LIABILITY",
      body: [
        "Detective Chat is provided \"as is\". To the extent the law allows, we don't guarantee it will be error-free or always available, and we aren't liable for any loss or damage arising from your use of the app. Nothing here limits rights you have under consumer law that can't be excluded.",
      ],
    },
    {
      heading: "CHANGES TO THESE TERMS",
      body: [
        "We may update these terms; the new version will appear here with a new date. Continuing to use Detective Chat means you accept them.",
      ],
    },
    {
      heading: "CONTACT",
      body: [
        `Questions? Email ${LASTSEEN_SUPPORT_EMAIL}.`,
      ],
    },
  ],
}
