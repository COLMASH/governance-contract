# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project Overview

This is a dual-purpose TypeScript repository configured for:
1. **TypeScript scripting** - General-purpose TypeScript development
2. **Solidity smart contract development** - Using Hardhat framework

## Running Code

### TypeScript Scripts

Run the main TypeScript file:
```bash
npm run dev
```

Run any TypeScript file directly:
```bash
npx ts-node src/filename.ts
```

Compile TypeScript to JavaScript:
```bash
npm run build      # Compiles to dist/
npm run start      # Runs compiled dist/index.js
```

### Solidity Contracts

Compile smart contracts:
```bash
npm run compile
```

Run Hardhat tests:
```bash
npm test
```

Start local Hardhat network:
```bash
npm run node
```

Deploy contracts (requires scripts/deploy.ts):
```bash
npm run deploy
```

## Project Structure

- `src/` - TypeScript source files (compiles to `dist/`)
- `contracts/` - Solidity smart contracts (Solidity 0.8.28)
- `test/` - Hardhat test files for smart contracts
- `artifacts/` - Compiled contract artifacts (generated, gitignored)
- `cache/` - Hardhat cache (generated, gitignored)
- `typechain-types/` - Auto-generated TypeScript typings for contracts (gitignored)

## Important Configuration Notes

**Module System**: The project uses CommonJS (`module: "commonjs"`) to maintain compatibility with Hardhat v2.26.x, which does not support ESM. Do not add `"type": "module"` to package.json or change the TypeScript module configuration to ESNext/ESM, as this will break Hardhat.

**Hardhat Configuration**: Located in `hardhat.config.ts` with toolbox plugins including Ethers.js, Chai matchers, TypeChain, and network helpers.
