# What the app needs in AWS. Only modules of the platform are allowed here.
module "uploads" {
  source   = "git::https://github.com/poc-myci/terraform-modules.git//s3-bucket?ref=v1.0.0"
  platform = var.platform
  name     = "uploads"
}

output "bucket_arn" { value = module.uploads.arn }
