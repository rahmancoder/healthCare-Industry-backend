#!/usr/bin/env -S node
import type { Contract as Start } from '../../snapshots/14b307d5bf7ec6f588b2ac57afb462fa6fe0916cc25f30a58457df73c049fd91/contract';
import startContract from '../../snapshots/14b307d5bf7ec6f588b2ac57afb462fa6fe0916cc25f30a58457df73c049fd91/contract.json' with { type: 'json' };
import type { Contract as End } from '../../snapshots/6d502994ca6b1b78ab8b7b825f769a5e3e5bf9892956b6c8740db5d21754d2ea/contract';
import endContract from '../../snapshots/6d502994ca6b1b78ab8b7b825f769a5e3e5bf9892956b6c8740db5d21754d2ea/contract.json' with { type: 'json' };
import { Migration, MigrationCLI } from '@prisma/orm-postgres/migration';

export default class M extends Migration<Start, End> {
  override readonly startContractJson = startContract;
  override readonly endContractJson = endContract;

  override get operations() {
    return [
      this.setDefault({
        schema: 'public',
        table: 'user',
        column: 'role',
        defaultSql: "DEFAULT 'user'",
      }),
    ];
  }
}

MigrationCLI.run(import.meta.url, M);
