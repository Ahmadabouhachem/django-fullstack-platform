from django.test import SimpleTestCase, override_settings
from django.urls import reverse
from rest_framework.test import APIClient


class HealthTests(SimpleTestCase):
    # SimpleTestCase forbids database queries, including session lookups.
    client_class = APIClient
    url = "/api/v1/health/"

    def test_public_json_without_database(self):
        self.assertEqual(reverse("v1:health"), self.url)
        self.client.cookies["sessionid"] = "x" * 32
        response = self.client.get(self.url)
        self.assertEqual(response.status_code, 200)
        self.assertEqual(response["Content-Type"], "application/json")
        self.assertEqual(response.json(), {
            "status": "ok",
            "message": "API is running successfully",
            "version": "v1",
        })

    def test_unsupported_methods(self):
        for method in ("POST", "PUT", "PATCH", "DELETE"):
            with self.subTest(method=method):
                response = self.client.generic(method, self.url)
                self.assertEqual(response.status_code, 405)
                self.assertIn("detail", response.json())

    @override_settings(CORS_ALLOWED_ORIGINS=["http://localhost:4200"])
    def test_cors_is_scoped_to_api_and_allowed_origin(self):
        origin = "http://localhost:4200"
        header = "Access-Control-Allow-Origin"
        response = self.client.get(self.url, HTTP_ORIGIN=origin)
        self.assertEqual(response[header], origin)
        preflight = self.client.options(
            self.url, HTTP_ORIGIN=origin, HTTP_ACCESS_CONTROL_REQUEST_METHOD="GET"
        )
        self.assertEqual(preflight[header], origin)
        denied = self.client.get(self.url, HTTP_ORIGIN="https://invalid.example")
        self.assertNotIn(header, denied.headers)
        admin = self.client.get(reverse("admin:index"), HTTP_ORIGIN=origin)
        self.assertRedirects(admin, "/admin/login/?next=/admin/",
                             fetch_redirect_response=False)
        self.assertNotIn(header, admin.headers)
