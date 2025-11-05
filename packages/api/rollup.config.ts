import commonjs from "@rollup/plugin-commonjs";
import json from "@rollup/plugin-json";
import { nodeResolve } from "@rollup/plugin-node-resolve";
import terser from "@rollup/plugin-terser";
import typescript from "@rollup/plugin-typescript";
import { defineConfig } from "rollup";

export default defineConfig({
  input: "src/index.ts",
  output: {
    compact: true,
    format: "esm",
    inlineDynamicImports: true,
    sourcemap: true,
  },
  plugins: [commonjs(), json(), nodeResolve({ preferBuiltins: true }), terser(), typescript()],
});
