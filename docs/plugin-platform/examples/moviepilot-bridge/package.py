"""Build a deterministic, generation-specific MoviePilot plugin ZIP."""
import argparse
import ast
import hashlib
import json
from pathlib import Path
import zipfile


def build(target, generation="v2"):
    """Package only the selected runtime source and reject mismatched versions."""
    root = Path(__file__).parent
    source = root / f"plugins.{generation}/dian115bridge/__init__.py"
    content = source.read_bytes()
    tree = ast.parse(content)
    plugin = next(node for node in tree.body if isinstance(node, ast.ClassDef) and node.name == "Dian115Bridge")
    version = next(ast.literal_eval(node.value) for node in plugin.body
                   if isinstance(node, ast.Assign)
                   and any(isinstance(item, ast.Name) and item.id == "plugin_version" for item in node.targets))
    metadata = json.loads((root / f"package.{generation}.json").read_text())["Dian115Bridge"]
    if version != metadata["version"] or next(iter(metadata["history"])) != f"v{version}":
        raise ValueError("Plugin source, market index and latest history versions must match")
    entry = zipfile.ZipInfo("dian115bridge/__init__.py", date_time=(2026, 11, 12, 0, 0, 0))
    entry.compress_type = zipfile.ZIP_DEFLATED
    entry.external_attr = 0o644 << 16
    with zipfile.ZipFile(target, "x") as archive:
        archive.writestr(entry, content)
    return hashlib.sha256(Path(target).read_bytes()).hexdigest()


if __name__ == "__main__":
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("target", type=Path)
    parser.add_argument("--generation", choices=("v2", "v3"), default="v2")
    args = parser.parse_args()
    print(f"SHA256 {build(args.target, args.generation)}  {args.target}")
