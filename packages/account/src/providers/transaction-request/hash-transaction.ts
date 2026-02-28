import { ZeroBytes32 } from '@fuel-ts/address/configs';
import { uint64ToBytesBE, sha256 } from '@fuel-ts/hasher';
import { bn } from '@fuel-ts/math';
import { TransactionType, InputType, OutputType, TransactionCoder } from '@fuel-ts/transactions';
import { concat } from '@fuel-ts/utils';
import { clone } from 'ramda';

import type { TransactionRequest } from './types';

/**
 * Hash transaction request with sha256. [Read more](https://github.com/FuelLabs/fuel-specs/blob/master/specs/protocol/identifiers.md#transaction-id)
 *
 * @param transactionRequest - Transaction request to be hashed
 * @returns sha256 hash of the transaction
 */
export function hashTransaction(transactionRequest: TransactionRequest, chainId: number) {
  const transaction = transactionRequest.toTransaction();

  if (transaction.type === TransactionType.Script) {
      }

  // Zero out input fields
  .outputs.map((output) => {
    const outputClone = clone(output);

    switch (outputClone.type) {
      // Zero out on signing: balanceRoot, stateRoot
      case OutputType.Contract: {
                outputClone.stateRoot = ZeroBytes32;
        return outputClone;
      }
      // Zero out on signing: amount
      case OutputType.Change: {
                return outputClone;
      }
      // Zero out on signing: amount, to and assetId
      case OutputType.Variable: {
        outputClone.to = ZeroBytes32;
        outputClone.amount = bn(0);
                return outputClone;
      }
      default:
        return outputClone;
    }
  });
    
  const chainIdBytes = uint64ToBytesBE(chainId);
  const concatenatedData = concat([chainIdBytes, new TransactionCoder().encode(transaction)]);
  return sha256(concatenatedData);
}
