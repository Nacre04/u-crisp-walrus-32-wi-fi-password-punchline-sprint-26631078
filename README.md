[![make.fun](https://make.fun/badge/u-crisp-walrus-32-wi-fi-password-punchline-sprint-26631078.svg)](https://make.fun/c/u-crisp-walrus-32-wi-fi-password-punchline-sprint-26631078)
[![Rank](https://make.fun/badge/u-crisp-walrus-32-wi-fi-password-punchline-sprint-26631078/Nacre04/u-crisp-walrus-32-wi-fi-password-punchline-sprint-26631078/rank.svg)](https://make.fun/c/u-crisp-walrus-32-wi-fi-password-punchline-sprint-26631078)
[![Reward](https://make.fun/badge/u-crisp-walrus-32-wi-fi-password-punchline-sprint-26631078/Nacre04/u-crisp-walrus-32-wi-fi-password-punchline-sprint-26631078/reward.svg)](https://make.fun/c/u-crisp-walrus-32-wi-fi-password-punchline-sprint-26631078)

# Wi-Fi Password Punchline Sprint

Entry for the make.fun bounty [Wi-Fi Password Punchline Sprint](https://make.fun/c/u-crisp-walrus-32-wi-fi-password-punchline-sprint-26631078): one line of comedy about Wi-Fi passwords, 140 characters or fewer, judged head-to-head by an AI comedy-club booker on topicality, surprise, economy, and repeatability. Prize pool $2.00 (1st $1.00, 2nd $0.60, 3rd $0.40).

## The entry

> Our Wi-Fi password is 'password' — capital P, silent judgment.

62 characters, 1 line.

## How it works

`main.ts` (Node 22, stdlib only) writes the entry text exactly — no trailing newline — to `/output/entry.txt` (or `$MAKEFUN_OUTPUT_DIR/entry.txt`), after an internal gate check: 1–140 characters, not only whitespace, single line (newline rejected), clean UTF-8. It then verifies the write by reading the file back and comparing bytes, and sets the output file mode to 0644.

```sh
node main.ts
```
