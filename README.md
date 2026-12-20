# Admin គ្រប់គ្រងកម្មវិធី (Neang)

Live: https://lylyneang.github.io/admin-panel/

Owner only: samneang030508@gmail.com (UI check + Firestore rules).
Code is public; security is Firebase Auth + Firestore rules, NOT hiding code.

## ⚠️ ដាក់ Firestore Rules សិន (ម្តងគត់)
1. Audio: https://console.firebase.google.com/project/audio-editor-bdd88/firestore/databases/-default-/security/rules
   → លុបចាស់ ដាក់អត្ថបទក្នុង `firestore.rules.audio` → Publish
2. Tien Len: https://console.firebase.google.com/project/tien-len-5d6eb/firestore/databases/-default-/security/rules
   → លុបចាស់ ដាក់អត្ថបទក្នុង `firestore.rules.tienlen` → Publish

## Schema
- Tien Len `users/{uid}`: email, coins, checkinStreak, checkinLast, wins, name, updatedAt
- Audio `proGrants/{emailLower}`: pro=true, proUntil (timestamp, optional = permanent), email, grantedAt
