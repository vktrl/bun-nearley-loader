/** biome-ignore-all lint/complexity/noBannedTypes: it don't matter */
/** biome-ignore-all lint/suspicious/noExplicitAny: none of this matters */

/** Nearley grammar source file */
declare module "*.ne" {
	import type { CompiledRules } from "nearley";

	const grammar: CompiledRules;
	export default grammar;
}

declare module "nearley/lib/nearley-language-bootstrapped.js" {
	import type { CompiledRules } from "nearley";

	const grammar: CompiledRules;
	export default grammar;
}

declare module "nearley/lib/compile.js" {
	interface CompileOptions {
		args?: string[];
		alreadycompiled?: string[];
		nojs?: boolean;
		version?: string;
	}

	interface CompileResult {
		rules: any[];
		body: string[];
		customTokens: string[];
		config: Record<string, string>;
		macros: Record<string, { args: string[]; exprs: any[] }>;
		start: string;
		version: string;
	}

	function Compile(structure: any[], opts: CompileOptions): CompileResult;

	export default Compile;
}

declare module "nearley/lib/generate.js" {
	interface CompileResult {
		rules: any[];
		body: string[];
		customTokens: string[];
		config: Record<string, string>;
		macros: Record<string, { args: string[]; exprs: any[] }>;
		start: string;
		version: string;
	}

	function generate(compiled: CompileResult, exportName: string): string;
	export default generate;
}

declare module "nearley/lib/lint.js" {
	interface CompileResult {
		rules: any[];
		body: string[];
		customTokens: string[];
		config: Record<string, string>;
		macros: Record<string, { args: string[]; exprs: any[] }>;
		start: string;
		version: string;
	}

	interface LintOptions {
		out?: NodeJS.WritableStream;
	}

	function lint(compiled: CompileResult, opts?: LintOptions): void;
	export default lint;
}

declare module "nearley/lib/stream.js" {
	import type { Writable } from "node:stream";
	import type { Parser } from "nearley/lib/nearley.js";

	class StreamWrapper extends Writable {
		constructor(parser: Parser);
	}

	export default StreamWrapper;
}
