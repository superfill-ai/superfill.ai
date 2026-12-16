import unittest

from scripts.firefox_release import public_config, verify


class FirefoxReleaseTests(unittest.TestCase):
    def setUp(self):
        self.config = {
            "WXT_WEBSITE_URL": "https://example.org",
            "WXT_SUPABASE_URL": "https://test.supabase.co",
            "WXT_SUPABASE_PUBLISHABLE_KEY": "sb_publishable_test",
        }

    def test_only_public_build_inputs_are_exported(self):
        env = dict(self.config, WXT_LANGFUSE_SECRET_KEY="private", FIREFOX_JWT_SECRET="private")
        self.assertEqual(public_config(env), self.config)

    def test_missing_inputs_fail_before_build(self):
        for key in self.config:
            with self.subTest(key=key), self.assertRaisesRegex(ValueError, key):
                public_config({k: v for k, v in self.config.items() if k != key})

    def test_rejects_private_keys_and_credentials_in_urls(self):
        for key, value in (
            ("WXT_SUPABASE_PUBLISHABLE_KEY", "sb_secret_private"),
            ("WXT_WEBSITE_URL", "https://user:private@example.org"),
            ("WXT_SUPABASE_URL", "https://test.supabase.co/?token=private"),
        ):
            with self.subTest(key=key), self.assertRaisesRegex(ValueError, key):
                public_config({**self.config, key: value})

    def test_added_missing_and_changed_files_each_block_release(self):
        expected = {"content.js": "original"}
        for actual in ({}, {"content.js": "changed"}, {**expected, "extra.js": "new"}):
            with self.subTest(actual=actual), self.assertRaisesRegex(ValueError, "differs"):
                verify(expected, actual)
