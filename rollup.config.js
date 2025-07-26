import rolldownConfig from "./rolldown.config.js";
export default {
  ...rolldownConfig,
  output: {
    ...rolldownConfig.output,
    dir: "dist-rollup",
  },
};
