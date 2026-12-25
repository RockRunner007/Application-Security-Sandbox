Imports System.Web
Imports System.Web.Optimization

Public Module BundleConfig
  ' For more information on bundling, visit https://go.microsoft.com/fwlink/?LinkId=301862
  Public Sub RegisterBundles(ByVal bundles As BundleCollection)
    bundles.Add(New ScriptBundle("~/bundles/jquery").Include(
               "~/Scripts/jquery-{version}.js"))

    bundles.Add(New ScriptBundle("~/bundles/navbar").Include(
                "~/Scripts/navbar.js"))

    bundles.Add(New StyleBundle("~/Content/css").Include(
                "~/Content/bootstrap.css",
                "~/Content/site.css"))
  End Sub
End Module