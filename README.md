# Rwendo

*Rwendo* is Shona for **journey**. It is a placement hours app for students. The
road runs from birth, through school, to university, and those stages are already
done. All the placement hours sit on the last stretch, from university to
graduation, with milestones at each quarter.

Live at **https://munya042.github.io/Rwendo/** (capital R).

## What it does

* The student chooses a female or male character and says how long the placement is, in months,
  weeks or hours. Months and weeks are counted as placement days, one for each date worked.
* An animated story, about 50 seconds long, walks the character from home through school,
  a goodbye at the bus and on to university. It plays by itself at the end of sign in, once, and can be watched again from My journey.
  It ends at a gate that welcomes the student to their own university, chosen from the 20
  in the Zimbabwe Council for Higher Education booklet, or typed in.
* One round button clocks in and out, and keeps counting with the app closed.
* One tap logs a usual day. Other times, breaks, notes and supervision can be added.
* The supervisor opens their area with a PIN, then approves days, adjusts the hours
  or leaves a note. Approved days are locked.
* Or the student sends the waiting days in a WhatsApp link. The supervisor approves on
  their own phone, with no account, and sends a link back.
* Ten languages: English, Shona, Ndebele, Chewa, Tonga, Shangani, Sotho, Tswana, Venda
  and Xhosa. The translations are drafts that speakers have not checked yet. Kalanga,
  Nambya, Ndau, Chibarwe, Tshwao and Zimbabwe Sign Language still need a speaker.
* Only approved hours move the student toward graduation. Supervision is kept separate unless
  the student chooses to count it.
* Progress graphs: hours by week or month, the climb to graduation with an expected
  finish date, and the usual days.
* Nine milestones to earn, from the first day to graduation.
* A calendar of logged days, scroll wheels for times, and fold out sections.
* Printable report, spreadsheet export, backup and restore.
* Works offline and installs to a phone home screen.

## Privacy

Everything stays in the browser on the student's own phone. There is no account,
server or tracking. Clearing browser data deletes the hours, so backups matter.

The PIN is stored only as a salted PBKDF2 hash. It stops casual or mistaken
approval. It is not proof, because anyone with technical skill and the phone could
change the stored data. Resetting a forgotten PIN sends every day approved
with it back to waiting.

Approval links carry the days inside the link, after the `#`, which browsers do not send
to the website. Anyone who has the link can read it. Notes are left out unless the student
adds them. Each supervisor's phone signs its replies with its own key, so a changed reply is
refused, and the short approval code on the report comes from that key. The app cannot tell
who is holding the phone, so a lecturer should check the code with the supervisor.

## Signing in

Optional. After setup, a screen says what happens with and without it. Without it, the hours
stay on the phone and only a backup file can bring them back. With it, a copy goes from the
phone to a private app folder in the student's own Google Drive (`drive.appdata`), so there is
no Rwendo server or database. Two copies that differ are never replaced without asking.

On a shared computer, such as at a library, **Finish and clear** saves the hours first and then
wipes everything from that browser. Students can also send themselves a link that holds their
whole record. Anyone with that link can open it. A record too long for a link becomes a file.

Google sign in works only on the website. To hide it again, set `PREVIEW` to `true` in
`index.html`. The OAuth client ID in the page is public by design. Never put a client secret in this repository. The privacy policy is `privacy.html`.

## Files

`index.html` is the whole app: plain HTML, CSS and JavaScript with no build step.
`sw.js` keeps it working offline. Change `CACHE` there and `VERSION` in
`index.html` with each release. Data is kept under the `rwendo.v2` storage key.

Every push to `main` publishes the site through GitHub Pages.

Made by Munashe. The Bricolage Grotesque font is used under the SIL Open Font
License, see `FONT-LICENSE.txt`.
