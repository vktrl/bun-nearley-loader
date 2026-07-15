import fs from "node:fs";
import type { BunPlugin } from "bun";
import nearley from "nearley";
import Compile from "nearley/lib/compile.js";
import generate from "nearley/lib/generate.js";
import lint from "nearley/lib/lint.js";
import nearleyGrammar from "nearley/lib/nearley-language-bootstrapped.js";
import StreamWrapper from "nearley/lib/stream.js";

async function compile(path: string) {
	const parser = new nearley.Parser(
		nearley.Grammar.fromCompiled(nearleyGrammar),
	);
	const source = fs.createReadStream(path);
	const output = await new Promise<string>((resolve, reject) => {
		source
			.pipe(new StreamWrapper(parser))
			.on("finish", () => {
				parser.feed("\n");
				const c = Compile(parser.results[0], { args: [path] });
				lint(c, { out: process.stderr });
				resolve(generate(c, "grammar"));
			})
			.on("error", reject);
	});
	return output.replace(
		/\(function\s*\(\)\s*\{\n((?:\n*.+\n)+)if\s\(typeof\smodule(?:.+\n*)+/m,
		"$1\n\nexport default grammar;",
	);
}

const plugin: BunPlugin = {
	name: "nearley-loader",
	setup(build) {
		build.onLoad({ filter: /\.ne$/ }, async (args) => {
			return {
				loader: "js",
				contents: await compile(args.path),
			};
		});
	},
};

Bun.plugin(plugin);

export default plugin;
