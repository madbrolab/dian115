"""Run against a real V3 checkout with its installed dependencies, without trackers.

MP_V3_ROOT=/path/to/MoviePilot /path/to/venv/bin/python test_bridge_v3.py
The host bootstrap creates a disposable database and stubs only its binary site
resource. Tracker I/O is mocked; dispatch, models, auth, routes and ZIP extraction
use the upstream implementation. Never point CONFIG_DIR at a live instance.
"""
import base64
import importlib
import json
import os
from pathlib import Path
import sys
import tempfile
import unittest
from unittest.mock import Mock, patch

ROOT = Path(__file__).resolve().parent
if not os.environ.get("MP_V3_ROOT"):
    raise SystemExit("Set MP_V3_ROOT to a MoviePilot V3 checkout with its dependencies installed")
sys.path.insert(0, os.environ["MP_V3_ROOT"])
_config = tempfile.TemporaryDirectory(prefix="dian115-mp-v3-test-")
os.environ["CONFIG_DIR"] = _config.name
os.environ["API_TOKEN"] = "dian115-v3-test-key-not-a-secret"
os.environ["VERSION_FLAG"] = "v3"
os.environ["DB_TYPE"] = "sqlite"

from app.testing.bootstrap import prepare_v3_backend

prepare_v3_backend(ROOT)

from fastapi import FastAPI, HTTPException
from fastapi.testclient import TestClient
from app.adapters.external.plugin.client import PluginMarketTransport
from app.adapters.system.plugin.package import PluginPackageManager
from app.adapters.web.plugin.routes import FastAPIDynamicRouteRegistry
from app.adapters.web.security import access
from app.modules import indexer as native_indexer
from app.plugins import dian115bridge as bridge
from app.schemas.site import SiteUserData
from app.schemas.types import MediaSource

packager = importlib.import_module("package")


class V3Contract(unittest.TestCase):
    def setUp(self):
        self.plugin = bridge.Dian115Bridge()
        self.plugin.init_plugin({"enabled": True})
        self.site = {"id": 13, "name": "Fixture", "domain": "https://tracker.example/",
                     "cookie": "current-cookie", "ua": "fixture-UA", "proxy": False,
                     "is_active": True, "rss": "https://tracker.example/rss?passkey=fixture"}
        self.rows = [{"title": "Show S01E01", "enclosure": "https://tracker.example/1.torrent",
                      "size": 1234, "seeders": 2, "pubdate": "2026-12-01 12:00:00"}]
        self.start_patch(patch.object(bridge.SitesHelper, "get_indexers", lambda _: [dict(self.site)]))
        self.health = Mock()
        self.start_patch(patch.object(native_indexer, "get_configured_site_health_service", return_value=self.health))
        # Any accidental unmocked network connection fails immediately.
        self.start_patch(patch("socket.socket.connect", side_effect=AssertionError("Network forbidden in V3 tests")))

    def start_patch(self, context):
        result = context.start()
        self.addCleanup(context.stop)
        return result

    def native_search(self, rows=None, failed=False):
        spider = Mock(is_error=failed, error_detail="upstream detail must stay private")
        spider.get_torrents.return_value = self.rows if rows is None else rows
        self.start_patch(patch.object(native_indexer, "SiteSpider", return_value=spider))
        return spider

    def test_native_generic_search_three_value_result_and_redaction(self):
        self.native_search()
        result = self.plugin.search({"site_id": 13, "keyword": "Show", "page": 2})["data"]
        self.assertEqual(1, result["raw_count"])
        torrent = result["torrents"][0]
        self.assertEqual(13, torrent["site"])
        self.assertEqual("Show S01E01", torrent["title"])
        self.assertFalse({"site_cookie", "site_ua", "site_proxy", "site_downloader"} & torrent.keys())
        self.health.success.assert_called_once()

    def test_native_search_empty_success_and_failure_are_distinct(self):
        spider = self.native_search(rows=[])
        self.assertEqual([], self.plugin.search({"site_id": 13})["data"]["torrents"])
        spider.is_error = True
        with self.assertRaises(HTTPException) as error:
            self.plugin.search({"site_id": 13})
        self.assertEqual(502, error.exception.status_code)
        self.assertNotIn("upstream detail", error.exception.detail)

    def test_host_throttle_and_disabled_sites_prevent_search(self):
        spider = self.native_search()
        with patch.object(bridge.SitesHelper, "check", return_value=(True, "rate limited")):
            with self.assertRaises(HTTPException) as error:
                self.plugin.search({"site_id": 13})
            self.assertEqual(409, error.exception.status_code)
        self.site["is_active"] = False
        with self.assertRaises(HTTPException):
            self.plugin.search({"site_id": 13})
        spider.get_torrents.assert_not_called()

    def test_invalid_search_never_contacts_tracker(self):
        spider = self.native_search()
        for bad in ({"page": True}, {"page": -1}, {"keyword": []}, {"media_type": "invalid"},
                    {"published_after": "2026-12-01"}, {"mteam_mode": "adult"}):
            with self.subTest(bad=bad), self.assertRaises(HTTPException) as error:
                self.plugin.search({"site_id": 13, **bad})
            self.assertEqual(400, error.exception.status_code)
        spider.get_torrents.assert_not_called()

    def test_specialized_parser_receives_category_and_page(self):
        self.site.update(parser="mTorrent", apikey="fixture-key")
        with patch.object(bridge.MTorrentSpider, "search", autospec=True, return_value=(False, self.rows)) as search:
            self.plugin.search({"site_id": 13, "keyword": "Show", "category": "401", "page": 2})
        self.assertEqual("401", search.call_args.kwargs["cat"])
        self.assertEqual(2, search.call_args.kwargs["page"])

    def test_unsupported_category_is_not_silently_dropped(self):
        self.site["parser"] = "TNodeSpider"
        with self.assertRaises(HTTPException) as error:
            self.plugin.search({"site_id": 13, "category": "401"})
        self.assertEqual(409, error.exception.status_code)

    def test_mteam_extended_search_uses_native_parser_and_rate_limit(self):
        self.site.update(parser="mTorrent", apikey="fixture-key")
        response = Mock(status_code=200)
        response.json.return_value = {"code": "0", "data": {"data": [
            {"id": "7", "name": "Movie", "size": "1234", "category": "401",
             "status": {"seeders": "3", "discount": "FREE"}, "createdDate": "2026-12-01 12:00:00"}
        ]}}
        with patch.object(bridge, "RequestUtils") as http, patch.object(bridge, "wait_for_site_request") as wait:
            http.return_value.post_res.return_value = response
            result = self.plugin.search({"site_id": 13, "mteam_mode": "adult", "page": 2,
                                         "published_after": "2026-12-01T00:00:00Z",
                                         "published_before": "2026-12-02T00:00:00Z"})["data"]
            params = http.return_value.post_res.call_args.kwargs["json"]
        self.assertEqual("adult", params["mode"])
        self.assertEqual([], params["categories"])
        self.assertEqual(3, params["pageNumber"])
        self.assertEqual("2026-12-01 08:00:00", params["uploadDateStart"])
        self.assertEqual(0, result["torrents"][0]["downloadvolumefactor"])
        wait.assert_called_once()

    def test_mteam_business_error_remains_failure(self):
        self.site.update(parser="mTorrent", apikey="fixture-key")
        with patch.object(bridge, "RequestUtils") as http:
            http.return_value.post_res.return_value = Mock(status_code=200, json=lambda: {"code": "403"})
            with self.assertRaises(HTTPException) as error:
                self.plugin.search({"site_id": 13, "mteam_mode": "normal"})
        self.assertEqual(502, error.exception.status_code)
        self.health.fail.assert_called_once()

    def test_torrent_current_credentials_and_media_identity(self):
        payload = {"site_id": 13, "torrent": {"site": 13, "title": "Show", "site_cookie": "stale",
                   "media_source": "imdb", "media_id": "tt1234567", "volume_factor": "free"}}
        with patch.object(bridge.DownloadChain, "download_torrent", return_value=(b"fixture-torrent", "", [])) as download:
            result = self.plugin.torrent(payload)
        self.assertEqual(b"fixture-torrent", base64.b64decode(result["data"]["content"]))
        torrent = download.call_args.args[0]
        self.assertIsInstance(torrent, bridge.TorrentInfo)
        self.assertEqual("current-cookie", torrent.site_cookie)
        self.assertEqual(MediaSource.IMDb, torrent.media_source)
        self.assertEqual("tt1234567", torrent.media_id)
        self.assertFalse(download.call_args.kwargs["notify"])

    def test_torrent_malformed_cross_site_magnet_and_oversize(self):
        for torrent in ([], {"site": 14}, {"site": True}):
            with self.subTest(torrent=torrent), self.assertRaises(HTTPException):
                self.plugin.torrent({"site_id": 13, "torrent": torrent})
        for content in (None, "magnet:?xt=fixture", b"x" * (self.plugin._limit + 1)):
            with patch.object(bridge.DownloadChain, "download_torrent", return_value=(content, "", [])):
                with self.assertRaises(HTTPException) as error:
                    self.plugin.torrent({"site_id": 13, "torrent": {"site": 13}})
                self.assertEqual(502, error.exception.status_code)

    def test_rss_uses_normalized_domain_and_redacts_credentials(self):
        torrent = bridge.TorrentInfo(site=13, title="RSS result", site_cookie="secret")
        with patch.object(bridge.TorrentsChain, "rss", return_value=[torrent]) as rss:
            result = self.plugin.rss({"site_id": 13})
        rss.assert_called_once_with("tracker.example")
        self.assertNotIn("site_cookie", result["data"]["torrents"][0])
        with patch.object(bridge.TorrentsChain, "rss", return_value=[]), self.assertRaises(HTTPException):
            self.plugin.rss({"site_id": 13})

    def test_rss_discovery_uses_frontend_address_and_render_setting(self):
        self.site.update(url="https://api.tracker.example/", render=True)
        with patch.object(bridge.RssHelper, "get_rss_link", return_value=("https://tracker.example/rss", "")) as discover:
            self.plugin.rss_url({"site_id": 13})
        self.assertEqual(self.site["domain"], discover.call_args.kwargs["url"])
        self.assertTrue(discover.call_args.kwargs["render"])

    def test_userdata_native_model_is_allowlisted(self):
        stats = SiteUserData(userid="42", username="tester", upload=100, download=20, ratio=5)
        with patch.object(bridge.SiteChain, "refresh_userdata", return_value=stats):
            result = self.plugin.userdata({"site_id": 13})["data"]
        self.assertEqual("42", result["tracker_user_id"])
        self.assertEqual(100, result["upload"])
        self.assertNotIn("cookie", result)

    def test_native_route_auth_envelope_reload_and_disable(self):
        app = FastAPI()
        def apis(_):
            return [{**api, "path": "/Dian115Bridge" + api["path"]} for api in self.plugin.get_api()]
        registry = FastAPIDynamicRouteRegistry(app, lambda: ["Dian115Bridge"], apis,
                                             access.verify_apikey, access.verify_apikey,
                                             "/api/v1/plugin", Mock())
        registry.update("Dian115Bridge", "add")
        registry.update("Dian115Bridge", "add")
        self.assertEqual(6, len([r for r in app.routes if r.path.startswith("/api/v1/plugin/")]))
        endpoint = "/api/v1/plugin/Dian115Bridge/capabilities"
        with TestClient(app) as client, patch.object(access, "validate_api_credential_identity"):
            self.assertEqual(401, client.post(endpoint, json={}).status_code)
            self.assertEqual(401, client.post(endpoint, json={}, headers={"X-API-KEY": "wrong"}).status_code)
            headers = {"X-API-KEY": os.environ["API_TOKEN"]}
            response = client.post(endpoint, json={}, headers=headers)
            self.assertEqual(200, response.status_code, response.text)
            self.assertEqual({"success", "message", "data"}, response.json().keys())
            self.assertEqual(1, response.json()["data"]["protocol"])
            self.plugin.init_plugin({"enabled": False})
            self.assertEqual(409, client.post(endpoint, json={}, headers=headers).status_code)
            registry.update("Dian115Bridge", "remove")
            self.assertEqual(404, client.post(endpoint, json={}, headers=headers).status_code)

    def test_market_selects_v3_and_does_not_fall_back_to_v2(self):
        transport = PluginMarketTransport()
        indexes = {generation: json.loads((ROOT / f"package.{generation}.json").read_text())
                   for generation in ("v2", "v3")}
        with patch.object(transport, "get_plugins", side_effect=lambda _, generation: indexes.get(generation, {})):
            self.assertEqual("v3", transport.get_plugin_package_version("Dian115Bridge", "https://github.com/madbrolab/dian115"))
            indexes["v3"] = {}
            self.assertIsNone(transport.get_plugin_package_version("Dian115Bridge", "https://github.com/madbrolab/dian115"))

    def test_native_release_installer_extracts_only_selected_source(self):
        with tempfile.TemporaryDirectory() as directory:
            root = Path(directory)
            archive = root / "dian115bridge_v2.0.0.zip"
            digest = packager.build(archive, "v3")
            second = root / "second.zip"
            self.assertEqual(digest, packager.build(second, "v3"))
            release = Mock(status_code=200, json=lambda: {"assets": [{"name": archive.name, "id": 42}]})
            asset = Mock(status_code=200, content=archive.read_bytes())
            manager = PluginPackageManager(plugin_root=root / "plugins")
            destination = root / "staging"
            with patch.object(manager, "_PluginPackageManager__request_with_fallback", side_effect=[release, asset]):
                success, message = manager._PluginPackageManager__install_from_release(
                    "Dian115Bridge", "madbrolab/dian115", "Dian115Bridge_v2.0.0", dest_root=destination)
            self.assertTrue(success, message)
            self.assertEqual(["__init__.py"], sorted(str(p.relative_to(destination)) for p in destination.rglob("*") if p.is_file()))
            self.assertEqual((ROOT / "plugins.v3/dian115bridge/__init__.py").read_bytes(),
                             (destination / "__init__.py").read_bytes())


if __name__ == "__main__":
    # The official autouse fixtures assemble the complete chain runtime ports.
    # Use them as a pytest plugin without copying private host implementation.
    import pytest
    raise SystemExit(pytest.main(["-p", "tests.conftest", "-v", __file__]))
