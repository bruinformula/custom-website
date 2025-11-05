import { basename } from "node:path";
import { defineConfig } from "vitest/config";

export const getBaseConfig = (dirName: string) =>
    defineConfig({
        test: {
            coverage: {
                enabled: true,
                include: ["src/**"],
                exclude: ["src/types/**"],
                thresholds: {
                    branches: 80,
                    functions: 80,
                    lines: 80,
                    statements: 80,
                },
            },
            silent: "passed-only",
            passWithNoTests: true,
        },
    });

    export default defineConfig({
        test: {
            workspace: ['packages/*'],
            silent: "passed-only",
        },
    })