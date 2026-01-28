import TicketValidator from '../src/pairtest/services/TicketValidator.js';
import TicketTypeRequest from '../src/pairtest/lib/TicketTypeRequest.js';
import InvalidPurchaseException from '../src/pairtest/lib/InvalidPurchaseException.js';

describe('TicketValidator', () => {
  let validator;

  beforeEach(() => {
    validator = new TicketValidator();
  });

  test('throws error if accountId is invalid', () => {
    expect(() => validator.validate(0, []))
      .toThrow(InvalidPurchaseException);
  });

  test('throws error if no ticket requests provided', () => {
    expect(() => validator.validate(1, []))
      .toThrow(InvalidPurchaseException);
  });

  test('throws error if total tickets exceed 25', () => {
    const tickets = [
      new TicketTypeRequest('ADULT', 26)
    ];

    expect(() => validator.validate(1, tickets))
      .toThrow(InvalidPurchaseException);
  });

  test('throws error if CHILD without ADULT', () => {
    const tickets = [
      new TicketTypeRequest('CHILD', 1)
    ];

    expect(() => validator.validate(1, tickets))
      .toThrow(InvalidPurchaseException);
  });

  test('throws error if INFANT without ADULT', () => {
    const tickets = [
      new TicketTypeRequest('INFANT', 1)
    ];

    expect(() => validator.validate(1, tickets))
      .toThrow(InvalidPurchaseException);
  });

  test('does not throw when ADULT is present', () => {
    const tickets = [
      new TicketTypeRequest('ADULT', 1),
      new TicketTypeRequest('CHILD', 1),
      new TicketTypeRequest('INFANT', 1)
    ];

    expect(() => validator.validate(1, tickets))
      .not.toThrow();
  });
});
