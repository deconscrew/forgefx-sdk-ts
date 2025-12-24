# ForgeFX TypeScript SDK

Official TypeScript SDK for the ForgeFX / Outlaw Code Studio API.

## Installation

npm install forgefx-sdk-ts

## Usage

import { ForgeFXClient } from 'forgefx-sdk-ts';

const fx = new ForgeFXClient({ apiKey: process.env.FORGEFX_API_KEY! });

await fx.health();
await fx.validate('forgefx-vampire-framework');

## Node Requirement

Node.js 18 or newer (native fetch required).

## Version

1.0.0
