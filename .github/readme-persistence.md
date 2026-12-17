# When a cleared README comes back on GitHub

First record the page URL and the field you edited. A repository README is a tracked file; a GitHub Project README and its short description are separate Project settings. They do not share a storage or deletion workflow.

| Surface | What to do when a blank save doesn't stick | How to verify |
| --- | --- | --- |
| Repository or profile README | If removal is intended, [delete the README file](https://docs.github.com/en/repositories/working-with-files/managing-files/deleting-files-in-a-repository) on a disposable branch rather than saving an empty editor. For a profile README, the repository is normally `OWNER/OWNER`. | Inspect the deletion commit and reload the same branch. GitHub can recognize a README under `.github/`, the root or `docs/`, so look for another [recognized README](https://docs.github.com/en/repositories/managing-your-repositorys-settings-and-features/customizing-your-repository/about-readmes) if one still appears. |
| GitHub Project README | Open the Project's [Settings](https://docs.github.com/en/issues/planning-and-tracking-with-projects/creating-projects/creating-a-project#updating-your-project-description-and-readme), not the linked repository. If a blank value doesn't persist, try `<!-- intentionally blank -->` as a reversible placeholder. | Reload Settings and verify the stored value and the rendered Project README. |
| GitHub Project short description | Edit the short description separately. [A single space worked in one report](https://github.com/JFWooten4/notes/issues/5#issuecomment-5021109295); GitHub may normalize or reject it, so don't assume it persisted. | Reload Project Settings and check the displayed description separately from the README. |

## Reproducing the Project UI issue safely

1. In a disposable Project, save distinct nonempty test values for both fields. Reload to establish that they persisted.
2. Clear one field, save, and record whether GitHub reports success. Reload in the same browser and reopen Settings.
3. Record whether the old text returns and whether a placeholder persists. Repeat independently for the other field.
4. If GitHub still reports success but brings the old value back, save the surface URL, browser/version, exact steps and a screenshot before reporting the hosted UI bug. Redact confidential project data in any report.

The repository cannot fix GitHub's hosted Project editor. This runbook documents the reported behavior and workarounds; it does not mark the underlying GitHub bug fixed.
