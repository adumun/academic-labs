#!/usr/bin/env python3
"""Run the exact Java blocks served in Cuenta simple, in isolated JDK 21 workspaces."""
from html.parser import HTMLParser
from pathlib import Path
import re
import subprocess
import tempfile

ROOT = Path(__file__).resolve().parents[1]
PAGE = ROOT / "activities/cuenta-simple-lab/index.html"


def require(condition, message):
    if not condition:
        raise AssertionError(message)


class PublishedExamples(HTMLParser):
    def __init__(self):
        super().__init__(convert_charrefs=True)
        self.step = None
        self.in_pre = False
        self.block = None
        self.blocks = {}

    def handle_starttag(self, tag, attrs):
        attrs = dict(attrs)
        if tag == "article" and "data-item" in attrs:
            self.step = attrs["id"]
        elif tag == "pre" and self.step:
            self.in_pre = True
        elif tag == "code" and self.in_pre:
            require(self.block is None, "Nested code")
            self.block = []

    def handle_data(self, data):
        if self.block is not None:
            self.block.append(data)

    def handle_endtag(self, tag):
        if tag == "code" and self.block is not None:
            self.blocks.setdefault(self.step, []).append("".join(self.block))
            self.block = None
        elif tag == "pre":
            self.in_pre = False
        elif tag == "article":
            self.step = None


def invoke(args, cwd):
    result = subprocess.run(args, cwd=cwd, text=True, encoding="utf-8",
                            capture_output=True, timeout=30, check=False)
    require(result.returncode == 0, f"{args[0]} failed: {result.stderr}")
    return result.stdout, result.stderr


def run_case(name, sources, expected, reject=False):
    with tempfile.TemporaryDirectory(prefix="cuenta-simple-") as temp:
        folder = Path(temp)
        for filename, source in sources.items():
            (folder / filename).write_text(source + "\n", encoding="utf-8")
        compile_args = ["Main.java"] + (["Cuenta.java"] if "Cuenta.java" in sources else [])
        require(set(compile_args) == set(sources), "Unexpected source inventory")
        invoke(["javac", *compile_args], folder)
        for filename in compile_args:
            require((folder / filename).with_suffix(".class").is_file(),
                    f"Missing compiled artifact: {filename}")
        stdout, stderr = invoke(["java", "-cp", ".", "Main"], folder)
        require(not stderr, f"{name}: unexpected stderr")
        observed = stdout.splitlines()
        if reject:
            # The mutant must compile and run; only the behavioral oracle rejects it.
            require(observed != expected and observed == ["Ana: 7000.0", "Pedro: 7000.0"],
                    f"{name}: wrong mutation behavior {observed!r}")
        else:
            require(observed == expected, f"{name}: {observed!r} != {expected!r}")
        print(f"{name}: {'expected behavioral rejection' if reject else 'PASS'}", flush=True)


def replace_once(source, old, new):
    require(source.count(old) == 1, f"Published edit anchor changed: {old}")
    return source.replace(old, new)


def main():
    for tool in ["java", "javac"]:
        a, b = invoke([tool, "-version"], ROOT)
        require(re.search(r'\b(?:openjdk|java|javac)(?: version)? "?21(?:[.\s"]|$)', a+b),
                f"{tool} must be JDK 21")
    parser = PublishedExamples()
    parser.feed(PAGE.read_text(encoding="utf-8"))
    parser.close()
    require({key: len(value) for key, value in parser.blocks.items()} ==
            {"paso-1": 1, "paso-2": 1, "paso-3": 2}, "Published block inventory changed")
    first, = parser.blocks["paso-1"]
    method, = parser.blocks["paso-2"]
    account, program = parser.blocks["paso-3"]
    require(first.startswith("public class Main {") and method.startswith("public class Main {")
            and account.startswith("public class Cuenta {") and program.startswith("public class Main {"),
            "Unexpected public classes")
    print("Published Java blocks: 4/4 extracted directly from HTML", flush=True)
    run_case("P01 original", {"Main.java": first}, ["Saldo inicial: 10000.0", "Saldo final: 12500.0"])
    run_case("P01 deposit variation", {"Main.java": replace_once(first, "double deposito = 2500;", "double deposito = 1000;")},
             ["Saldo inicial: 10000.0", "Saldo final: 11000.0"])
    run_case("P02 reusable method", {"Main.java": method}, ["Saldo final: 12500.0", "Otro saldo: 4500.0"])
    baseline = ["Ana: 12500.0", "Pedro: 4500.0"]
    run_case("P03 independent objects", {"Cuenta.java": account, "Main.java": program}, baseline)
    for amount, expected in [(1000, ["Ana: 13500.0", "Pedro: 4500.0"]), (0, baseline)]:
        changed = replace_once(program, "ana.depositar(2500);", f"ana.depositar(2500);\n        ana.depositar({amount});")
        run_case(f"P04 additional deposit {amount}", {"Cuenta.java": account, "Main.java": changed}, expected)
    mutant = replace_once(account, "private double saldo;", "private static double saldo;")
    run_case("P04 static saldo mutation", {"Cuenta.java": mutant, "Main.java": program}, baseline, reject=True)
    print("Cuenta simple: 4 published blocks, 6 positive runs, 1 detected behavioral mutation PASS", flush=True)


if __name__ == "__main__":
    main()
