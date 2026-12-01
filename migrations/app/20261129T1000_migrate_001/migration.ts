#!/usr/bin/env -S node
import type { Contract as End } from '../../snapshots/4063593c4e5735181ab53e1a3ef87000e9ba34cb1997affee9a9842801e01584/contract';
import endContract from '../../snapshots/4063593c4e5735181ab53e1a3ef87000e9ba34cb1997affee9a9842801e01584/contract.json' with { type: 'json' };
import type { Contract as Start } from '../../snapshots/c518f2da432f5ae40c5081c00b019995491b9db70cbf4381e14f5d11079a1884/contract';
import startContract from '../../snapshots/c518f2da432f5ae40c5081c00b019995491b9db70cbf4381e14f5d11079a1884/contract.json' with { type: 'json' };
import { Migration, MigrationCLI } from '@prisma/orm-postgres/migration';

export default class M extends Migration<Start, End> {
  override readonly startContractJson = startContract;
  override readonly endContractJson = endContract;

  override get operations() {
    return [
      this.createIndex({
        schema: 'public',
        table: 'Role',
        index: 'Role_name_idx_ce87e6ba',
        columns: ['name'],
      }),
    ];
  }
}

MigrationCLI.run(import.meta.url, M);
