#!/usr/bin/env -S node
import type { Contract as End } from '../../snapshots/14b307d5bf7ec6f588b2ac57afb462fa6fe0916cc25f30a58457df73c049fd91/contract';
import endContract from '../../snapshots/14b307d5bf7ec6f588b2ac57afb462fa6fe0916cc25f30a58457df73c049fd91/contract.json' with { type: 'json' };
import type { Contract as Start } from '../../snapshots/759c48b2e726b9e1d694f6512a28081943df0d9afac18ab5d8f86787e033b958/contract';
import startContract from '../../snapshots/759c48b2e726b9e1d694f6512a28081943df0d9afac18ab5d8f86787e033b958/contract.json' with { type: 'json' };
import { Migration, MigrationCLI, col } from '@prisma/orm-postgres/migration';

export default class M extends Migration<Start, End> {
  override readonly startContractJson = startContract;
  override readonly endContractJson = endContract;

  override get operations() {
    return [
      this.addColumn({
        schema: 'public',
        table: 'user',
        column: col('bio', 'text', { codecRef: { codecId: 'pg/text@1' } }),
      }),
    ];
  }
}

MigrationCLI.run(import.meta.url, M);
