import hashlib
import re
import unittest
from pathlib import Path


ROOT = Path(__file__).resolve().parents[1]


class StaticSecurityTests(unittest.TestCase):
    def test_no_inline_style_or_script_tags(self):
        html = (ROOT / "index.html").read_text(encoding="utf-8")
        self.assertNotRegex(html, r"<style(?:\s[^>]*)?>")
        self.assertNotIn(" style=", html)
        for match in re.finditer(r"<script\b([^>]*)>(.*?)</script>", html, re.DOTALL):
            attributes, body = match.groups()
            self.assertIn('src=', attributes)
            self.assertEqual(body.strip(), "")

    def test_no_inner_html_or_external_chart_cdn(self):
        app = (ROOT / "app.js").read_text(encoding="utf-8")
        html = (ROOT / "index.html").read_text(encoding="utf-8")
        self.assertNotIn("innerHTML", app)
        self.assertNotIn("cdn.jsdelivr.net", html)
        self.assertIn('textContent = String(value)', app)
        self.assertIn("createElement(\"td\")", app)

    def test_strict_csp_has_only_self_sources(self):
        html = (ROOT / "index.html").read_text(encoding="utf-8")
        policy = re.search(r'<meta[^>]+http-equiv="Content-Security-Policy"[^>]+content="([^"]+)"', html)
        self.assertIsNotNone(policy)
        value = policy.group(1)
        self.assertIn("script-src 'self'", value)
        self.assertIn("style-src 'self'", value)
        self.assertNotIn("'unsafe-inline'", value)
        self.assertIn("object-src 'none'", value)
        self.assertNotIn("cdn.", value)

    def test_local_chart_asset_hash_matches_notice(self):
        asset = ROOT / "vendor" / "chart.umd.min.js"
        digest = hashlib.sha256(asset.read_bytes()).hexdigest()
        notice = (ROOT / "vendor" / "THIRD_PARTY_NOTICES.md").read_text(encoding="utf-8")
        self.assertIn(digest, notice)
        self.assertIn("4.5.1", notice)
        self.assertIn("MIT", notice)


if __name__ == "__main__":
    unittest.main()
