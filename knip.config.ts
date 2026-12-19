import type { KnipConfig } from "knip";

export default {
	entry: ["src/**/*.test.*", "src/rules/*.test.ts"],
	ignore: ["src/rules/sandbox/**"],
	ignoreDependencies: ["@typescript-eslint/parser!"],
	ignoreExportsUsedInFile: { interface: true, type: true },
	project: ["!src/rules/ruleTester.ts!", "src/**/*.ts!"],
	treatConfigHintsAsErrors: true,
} satisfies KnipConfig;
