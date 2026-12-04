#!/usr/bin/env -S node
import type { Contract as Start } from '../../snapshots/4063593c4e5735181ab53e1a3ef87000e9ba34cb1997affee9a9842801e01584/contract';
import startContract from '../../snapshots/4063593c4e5735181ab53e1a3ef87000e9ba34cb1997affee9a9842801e01584/contract.json' with { type: 'json' };
import type { Contract as End } from '../../snapshots/8097f797138b0f1acab25f3dbd92bff3deded835c43a45ea35bc88cc2358882e/contract';
import endContract from '../../snapshots/8097f797138b0f1acab25f3dbd92bff3deded835c43a45ea35bc88cc2358882e/contract.json' with { type: 'json' };
import { Migration, MigrationCLI } from '@prisma/orm-postgres/migration';

export default class M extends Migration<Start, End> {
  override readonly startContractJson = startContract;
  override readonly endContractJson = endContract;

  override get operations() {
    return [
      this.dropConstraint({
        schema: 'public',
        table: 'Patient',
        constraint: 'Patient_userId_fkey',
        kind: 'foreignKey',
      }),
      this.dropConstraint({
        schema: 'public',
        table: 'Session',
        constraint: 'Session_doctorId_fkey',
        kind: 'foreignKey',
      }),
      this.dropConstraint({
        schema: 'public',
        table: 'Session',
        constraint: 'Session_patientId_fkey',
        kind: 'foreignKey',
      }),
      this.dropConstraint({
        schema: 'public',
        table: 'User',
        constraint: 'User_roleId_fkey',
        kind: 'foreignKey',
      }),
      this.dropIndex({ schema: 'public', table: 'Role', index: 'Role_name_idx_ce87e6ba' }),
      this.dropNotNull({ schema: 'public', table: 'Session', column: 'doctorId' }),
      this.dropNotNull({ schema: 'public', table: 'Session', column: 'patientId' }),
      this.addUnique({
        schema: 'public',
        table: 'Role',
        constraint: 'Role_name_key',
        columns: ['name'],
      }),
      this.addForeignKey({
        schema: 'public',
        table: 'Patient',
        foreignKey: {
          name: 'Patient_userId_fkey',
          columns: ['userId'],
          references: { schema: 'public', table: 'User', columns: ['id'] },
          onDelete: 'setNull',
        },
      }),
      this.addForeignKey({
        schema: 'public',
        table: 'Session',
        foreignKey: {
          name: 'Session_doctorId_fkey',
          columns: ['doctorId'],
          references: { schema: 'public', table: 'User', columns: ['id'] },
          onDelete: 'setNull',
        },
      }),
      this.addForeignKey({
        schema: 'public',
        table: 'Session',
        foreignKey: {
          name: 'Session_patientId_fkey',
          columns: ['patientId'],
          references: { schema: 'public', table: 'Patient', columns: ['id'] },
          onDelete: 'setNull',
        },
      }),
      this.addForeignKey({
        schema: 'public',
        table: 'User',
        foreignKey: {
          name: 'User_roleId_fkey',
          columns: ['roleId'],
          references: { schema: 'public', table: 'Role', columns: ['id'] },
          onDelete: 'restrict',
        },
      }),
    ];
  }
}

MigrationCLI.run(import.meta.url, M);
