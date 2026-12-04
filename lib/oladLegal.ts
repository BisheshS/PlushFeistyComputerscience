// OLAD (iOS journal by puchka) Privacy Policy and Terms of Use.
// Every data fact here was checked against the app code in ~/Projects/olad-app (2026-12-04):
// no URLSession, no network code, no third-party SDKs; data is one JSON file in the App Group
// (OLAD/Shared/StoreFile.swift); reminders are local notifications (ReminderPlan).
// If the app starts to send anything, update this file first.
import type { LegalDoc } from './flipLegal'
import { OLAD_SUPPORT_EMAIL } from './olad'

export const oladPrivacy: LegalDoc = {
  title: "Privacy Policy",
  lastUpdated: "Last updated: 4 December 2026",
  intro: "OLAD is a journal where you write one line a day. It has no account and no server. It collects nothing. Your writing stays on your iPhone.",
  sections: [
    {
      heading: "WHAT WE COLLECT",
      body: [
        "Nothing. OLAD has no sign-up, no analytics, no advertising and no tracking. The app contains no third-party code that sends data, and it makes no network requests.",
      ],
    },
    {
      heading: "WHAT'S STORED ON YOUR IPHONE",
      body: [
        "OLAD saves your lines, and the people, places and feelings you add to them, in one file in the app's private storage on this device. The OLAD widget reads the same file so it can show today's line. Your reminder time is saved with it.",
        "Nobody else, including us, can see this data. If you back up your iPhone to iCloud or a computer, Apple includes app data like this in that backup, under your control and Apple's backup terms.",
      ],
    },
    {
      heading: "REMINDERS",
      body: [
        "If you allow notifications, OLAD schedules a daily reminder on your iPhone. iOS creates and shows it. Nothing is sent to us or to anyone else.",
      ],
    },
    {
      heading: "EXPORT AND IMPORT",
      body: [
        "Export makes a file of your lines and opens Apple's share sheet. You choose where it goes. We never receive it. Import reads a file you pick on your iPhone.",
      ],
    },
    {
      heading: "NO ADS, NO TRACKING",
      body: [
        "OLAD has no ads and no advertising SDKs. It does not use the advertising identifier, it does not ask to track you, and it does not sell or share your data.",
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
        "In Settings, Erase everything deletes every line from this iPhone. You can delete a single line from its page. Deleting the app removes everything it stored on your iPhone.",
      ],
    },
    {
      heading: "CHILDREN",
      body: [
        "OLAD collects no personal information from anyone, including children.",
      ],
    },
    {
      heading: "CHANGES",
      body: [
        "If this ever changes, we will update this page and the app before the change takes effect.",
      ],
    },
    {
      heading: "CONTACT",
      body: [
        `Questions about privacy? Email ${OLAD_SUPPORT_EMAIL}.`,
      ],
    },
  ],
}

export const oladTerms: LegalDoc = {
  title: "Terms of Use",
  lastUpdated: "Last updated: 4 December 2026",
  intro: "These terms cover your use of OLAD, a journal app by puchka. By using the app you agree to them. They sit on top of Apple's Standard Licensed Application End User License Agreement (https://www.apple.com/legal/internet-services/itunes/dev/stdeula/), which also applies. If the two disagree, these terms apply only where the law allows.",
  sections: [
    {
      heading: "FREE TO USE",
      body: [
        "OLAD is free. It has no in-app purchases and no subscriptions.",
      ],
    },
    {
      heading: "YOUR WRITING IS YOURS",
      body: [
        "You own everything you write in OLAD. We never receive it and we claim no rights to it.",
      ],
    },
    {
      heading: "KEEP YOUR OWN COPY",
      body: [
        "Your lines are stored only on your iPhone. If you lose or reset the phone, or erase the app, they can be lost. Use Export in Settings to keep a copy. We can't recover your lines, because we never have them.",
      ],
    },
    {
      heading: "NOT MEDICAL ADVICE",
      body: [
        "OLAD is a journal. It is not a medical or mental health service. If you are struggling, please talk to a doctor or a local helpline.",
      ],
    },
    {
      heading: "THE APP",
      body: [
        "OLAD is provided as it is, without promises that it will always work or be free of errors. To the extent the law allows, puchka is not liable for loss of data or other damage from using the app. Nothing here limits rights you have by law.",
        "The typefaces Cormorant Garamond and EB Garamond are used under the SIL Open Font License 1.1.",
      ],
    },
    {
      heading: "CHANGES",
      body: [
        "We may update these terms. The date at the top shows the latest version. If you keep using OLAD after a change, you accept it.",
      ],
    },
    {
      heading: "CONTACT",
      body: [
        `Questions? Email ${OLAD_SUPPORT_EMAIL}.`,
      ],
    },
  ],
}
