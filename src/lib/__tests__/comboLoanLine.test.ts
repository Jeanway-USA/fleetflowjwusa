import { describe, expect, it } from 'vitest';
import { classifyStatementLine } from '../expense-classifier';

describe('combined repair-loan installment lines', () => {
  it('reads Landstar combo lines without "LN" as a repair cost, not a truck payment', () => {
    for (const line of ['RP/RF/RP CMBO 11/12/26', 'RPR/RPR CMBO 2/9/26']) {
      expect(classifyStatementLine(line)).toMatchObject({ action: 'retype', toType: 'Maintenance' });
    }
  });
  it('leaves an ordinary truck payment line alone', () => {
    expect(classifyStatementLine('TRUCK PAYMENT 11/12/26')).toBeNull();
  });
});
