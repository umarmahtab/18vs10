import next from "eslint-config-next/core-web-vitals";
const config = [
  ...next,
  { ignores: [".next/**", ".cache/**", "next-env.d.ts", "public/vendor/**"] },
];

export default config;
