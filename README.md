# sample-app

An ordinary app that is released by the [`delivery`](https://github.com/poc-myci/delivery) proof of concept. `delivery.yaml` is all that its team writes about CI/CD. The platform created the files in `.github/workflows`.

Every merge to `main` is released to dev, and then to staging once it works in dev. Prod also waits for an approver who did not write the change.

When the tests after a deploy fail, users stay on the old version. The platform puts the last good release back in `gitops`, and the next environment stays closed.

The app has a bucket of its own in each environment, described in `infra/`. `/bucket` shows which one it got.

To go back to an earlier release, an approver runs the workflow `delivery` by hand, from the Actions page.
