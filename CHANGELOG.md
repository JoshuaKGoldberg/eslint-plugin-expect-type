# Changelog

## [0.8.0](https://github.com/JoshuaKGoldberg/eslint-plugin-expect-type/compare/v0.7.3...v0.8.0) (2026-12-25)

### Features

- raise the minimum Node.js version to 22.22.2 ([#901](https://github.com/JoshuaKGoldberg/eslint-plugin-expect-type/issues/901)) ([83d77a1](https://github.com/JoshuaKGoldberg/eslint-plugin-expect-type/commit/83d77a19f4dacbb6476795551f3ac4c1ad1cb3d2)), closes [#900](https://github.com/JoshuaKGoldberg/eslint-plugin-expect-type/issues/900), references [#899](https://github.com/JoshuaKGoldberg/eslint-plugin-expect-type/issues/899)

## [0.7.3](https://github.com/JoshuaKGoldberg/eslint-plugin-expect-type/compare/v0.7.2...v0.7.3) (2026-11-24)

### Bug Fixes

- bump to create-typescript-app@2.87.18 ([#867](https://github.com/JoshuaKGoldberg/eslint-plugin-expect-type/issues/867)) ([6d33c09](https://github.com/JoshuaKGoldberg/eslint-plugin-expect-type/commit/6d33c0908ba3252a2d9761781b8fcefa4ce07192)), closes [#866](https://github.com/JoshuaKGoldberg/eslint-plugin-expect-type/issues/866)

## [0.7.2](https://github.com/JoshuaKGoldberg/eslint-plugin-expect-type/compare/v0.7.1...v0.7.2) (2026-11-19)

### Bug Fixes

- bump to create-typescript-app@2.75 with transitions action ([#825](https://github.com/JoshuaKGoldberg/eslint-plugin-expect-type/issues/825)) ([508f205](https://github.com/JoshuaKGoldberg/eslint-plugin-expect-type/commit/508f205a827ff6d36e76838f71307de8bedc9942)), closes [#821](https://github.com/JoshuaKGoldberg/eslint-plugin-expect-type/issues/821)

## [0.7.1](https://github.com/JoshuaKGoldberg/eslint-plugin-expect-type/compare/v0.7.0...v0.7.1) (2026-11-19)

### Bug Fixes

- ignore diagnostics from other files when checking $ExpectError ([#853](https://github.com/JoshuaKGoldberg/eslint-plugin-expect-type/issues/853)) ([0a67958](https://github.com/JoshuaKGoldberg/eslint-plugin-expect-type/commit/0a679588c675cc6dd3f1e1c9201b18e95a8e372e)), closes [#851](https://github.com/JoshuaKGoldberg/eslint-plugin-expect-type/issues/851)

# [0.7.0](https://github.com/JoshuaKGoldberg/eslint-plugin-expect-type/compare/v0.6.2...v0.7.0) (2026-09-19)

### Features

- add auto-fixer for $ExpectType assertions ([#836](https://github.com/JoshuaKGoldberg/eslint-plugin-expect-type/issues/836)) ([634045c](https://github.com/JoshuaKGoldberg/eslint-plugin-expect-type/commit/634045c5615d105e7ff97cc66326a6b1853e17cf)), closes [#52](https://github.com/JoshuaKGoldberg/eslint-plugin-expect-type/issues/52) [#47](https://github.com/JoshuaKGoldberg/eslint-plugin-expect-type/issues/47)
- reuse program source files and cache language services for twoslash assertions ([#835](https://github.com/JoshuaKGoldberg/eslint-plugin-expect-type/issues/835)) ([738c26e](https://github.com/JoshuaKGoldberg/eslint-plugin-expect-type/commit/738c26e8b59f6dc32c4e3c43fc009490107f752d)), closes [#637](https://github.com/JoshuaKGoldberg/eslint-plugin-expect-type/issues/637)

## [0.6.2](https://github.com/JoshuaKGoldberg/eslint-plugin-expect-type/compare/v0.6.1...v0.6.2) (2024-11-29)

### Bug Fixes

- allow spaces around assertions ([#645](https://github.com/JoshuaKGoldberg/eslint-plugin-expect-type/issues/645)) ([b8e3014](https://github.com/JoshuaKGoldberg/eslint-plugin-expect-type/commit/b8e3014be6620172b7802949542b4ec5615532c0)), closes [#644](https://github.com/JoshuaKGoldberg/eslint-plugin-expect-type/issues/644)

## [0.6.1](https://github.com/JoshuaKGoldberg/eslint-plugin-expect-type/compare/v0.6.0...v0.6.1) (2024-11-29)

### Bug Fixes

- clear programs cache if >90% of heap is used ([#643](https://github.com/JoshuaKGoldberg/eslint-plugin-expect-type/issues/643)) ([9596a34](https://github.com/JoshuaKGoldberg/eslint-plugin-expect-type/commit/9596a34934f4ddb8d0871dc1730888d5c4a0bcee)), closes [#642](https://github.com/JoshuaKGoldberg/eslint-plugin-expect-type/issues/642)

# [0.6.0](https://github.com/JoshuaKGoldberg/eslint-plugin-expect-type/compare/v0.5.1...v0.6.0) (2024-11-29)

### Features

- add versionsToTest option to support multiple TypeScript versions ([#635](https://github.com/JoshuaKGoldberg/eslint-plugin-expect-type/issues/635)) ([153f83e](https://github.com/JoshuaKGoldberg/eslint-plugin-expect-type/commit/153f83ec0802507101dedfc9b980f9bd79ff0972)), closes [#107](https://github.com/JoshuaKGoldberg/eslint-plugin-expect-type/issues/107)

## [0.5.1](https://github.com/JoshuaKGoldberg/eslint-plugin-expect-type/compare/v0.5.0...v0.5.1) (2024-11-29)

### Bug Fixes

- remove unusable message IDs ([#639](https://github.com/JoshuaKGoldberg/eslint-plugin-expect-type/issues/639)) ([8452533](https://github.com/JoshuaKGoldberg/eslint-plugin-expect-type/commit/8452533f390ce17038848c0fbd9f3df08443fccf)), closes [#114](https://github.com/JoshuaKGoldberg/eslint-plugin-expect-type/issues/114) [#636](https://github.com/JoshuaKGoldberg/eslint-plugin-expect-type/issues/636) [#638](https://github.com/JoshuaKGoldberg/eslint-plugin-expect-type/issues/638) [#114](https://github.com/JoshuaKGoldberg/eslint-plugin-expect-type/issues/114)

# [0.5.0](https://github.com/JoshuaKGoldberg/eslint-plugin-expect-type/compare/v0.4.3...v0.5.0) (2024-11-28)

### Features

- support ||s and type normalization for comparisons ([#634](https://github.com/JoshuaKGoldberg/eslint-plugin-expect-type/issues/634)) ([8724da8](https://github.com/JoshuaKGoldberg/eslint-plugin-expect-type/commit/8724da8b1e08b71de85661d620aad2600a6b75e5)), closes [#108](https://github.com/JoshuaKGoldberg/eslint-plugin-expect-type/issues/108) [#109](https://github.com/JoshuaKGoldberg/eslint-plugin-expect-type/issues/109) [#108](https://github.com/JoshuaKGoldberg/eslint-plugin-expect-type/issues/108) [#109](https://github.com/JoshuaKGoldberg/eslint-plugin-expect-type/issues/109)

## [0.4.3](https://github.com/JoshuaKGoldberg/eslint-plugin-expect-type/compare/v0.4.2...v0.4.3) (2024-09-12)

### Bug Fixes

- revert src/index.ts back to legacy config format ([#488](https://github.com/JoshuaKGoldberg/eslint-plugin-expect-type/issues/488)) ([1631ccc](https://github.com/JoshuaKGoldberg/eslint-plugin-expect-type/commit/1631ccc53846a161d02887461cbe8f63d77d1cce)), closes [#486](https://github.com/JoshuaKGoldberg/eslint-plugin-expect-type/issues/486) [#462](https://github.com/JoshuaKGoldberg/eslint-plugin-expect-type/issues/462)

## [0.4.2](https://github.com/JoshuaKGoldberg/eslint-plugin-expect-type/compare/v0.4.1...v0.4.2) (2024-09-10)

### Bug Fixes

- bump ESLint-related packages to latest ([#468](https://github.com/JoshuaKGoldberg/eslint-plugin-expect-type/issues/468)) ([0969206](https://github.com/JoshuaKGoldberg/eslint-plugin-expect-type/commit/096920640acd0ab56e0d89ea0aa241ed99d6f1dc)), closes [#463](https://github.com/JoshuaKGoldberg/eslint-plugin-expect-type/issues/463) [#465](https://github.com/JoshuaKGoldberg/eslint-plugin-expect-type/issues/465)

## [0.4.1](https://github.com/JoshuaKGoldberg/eslint-plugin-expect-type/compare/v0.4.0...v0.4.1) (2024-09-09)

### Bug Fixes

- make `recommended` config a valid flat config ([#462](https://github.com/JoshuaKGoldberg/eslint-plugin-expect-type/issues/462)) ([3e89c46](https://github.com/JoshuaKGoldberg/eslint-plugin-expect-type/commit/3e89c46c23c4c254157c5850ebc53001191e1758)), closes [#142](https://github.com/JoshuaKGoldberg/eslint-plugin-expect-type/issues/142) [eslint/eslint#18869](https://github.com/eslint/eslint/issues/18869)

# [0.4.0](https://github.com/JoshuaKGoldberg/eslint-plugin-expect-type/compare/v0.3.0...v0.4.0) (2024-03-26)

### Features

- support ESLint 9 and typescript-eslint 7 ([#249](https://github.com/JoshuaKGoldberg/eslint-plugin-expect-type/issues/249)) ([039e3d8](https://github.com/JoshuaKGoldberg/eslint-plugin-expect-type/commit/039e3d83bf2d1b3aeb36fc5af603d0694e0ff335)), closes [#142](https://github.com/JoshuaKGoldberg/eslint-plugin-expect-type/issues/142)

# [0.3.0](https://github.com/JoshuaKGoldberg/eslint-plugin-expect-type/compare/v0.2.0...v0.3.0) (2023-12-20)

### Bug Fixes

- also replace \r in string whitespace ([#73](https://github.com/JoshuaKGoldberg/eslint-plugin-expect-type/issues/73)) ([19ac77e](https://github.com/JoshuaKGoldberg/eslint-plugin-expect-type/commit/19ac77e0c0c4faa75ac2339e3192d2ec3ba100f9))
- factor all whitespace in first-on-line check ([#86](https://github.com/JoshuaKGoldberg/eslint-plugin-expect-type/issues/86)) ([a3d5499](https://github.com/JoshuaKGoldberg/eslint-plugin-expect-type/commit/a3d5499ebc513c83b322fe789c9b21a7efff271d))
- only update type snapshots if process.argv includes --fix ([#113](https://github.com/JoshuaKGoldberg/eslint-plugin-expect-type/issues/113)) ([d384c6d](https://github.com/JoshuaKGoldberg/eslint-plugin-expect-type/commit/d384c6dd0a5d75379544e27d05ada684d5b705c4)), closes [#14](https://github.com/JoshuaKGoldberg/eslint-plugin-expect-type/issues/14)

### Features

- clarify TypeScript support range ([#119](https://github.com/JoshuaKGoldberg/eslint-plugin-expect-type/issues/119)) ([838434b](https://github.com/JoshuaKGoldberg/eslint-plugin-expect-type/commit/838434b1c7e43c3774dfbd5bea5d45d33048d0ab)), closes [#68](https://github.com/JoshuaKGoldberg/eslint-plugin-expect-type/issues/68)
