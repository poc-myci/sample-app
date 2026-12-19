# sample-app

An ordinary app that is released by the [`delivery`](https://github.com/poc-myci/delivery) proof of concept. `delivery.yaml` is all that its team writes about CI/CD. The platform created the files in `.github/workflows`.

Every merge to `main` is released to dev, and then to staging once it works in dev. Prod also waits for an approver who did not write the change.
