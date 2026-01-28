import { jest } from '@jest/globals';
import TicketTypeRequest from '../src/pairtest/lib/TicketTypeRequest.js';
import InvalidPurchaseException from '../src/pairtest/lib/InvalidPurchaseException.js';
import TicketService from '../src/pairtest/TicketService.js';
import TicketValidator from '../src/pairtest/services/TicketValidator.js';
import TicketCalculator from '../src/pairtest/services/TicketCalculator.js';

describe('TicketService', () => {
  let ticketService;
  let paymentService;
  let seatService;

  beforeEach(() => {
    paymentService = { makePayment: jest.fn() };
    seatService = { reserveSeat: jest.fn() };

    ticketService = new TicketService({
      validator: new TicketValidator(),
      calculator: new TicketCalculator(),
      paymentService,
      seatService
    });
  });

  test('throws error if accountId is invalid', () => {
    expect(() => ticketService.purchaseTickets(0)).toThrow(InvalidPurchaseException);
  });

  test('throws error if no ticket types provided', () => {
    expect(() => ticketService.purchaseTickets(1)).toThrow(InvalidPurchaseException);
  });

  test('throws error if total tickets > 25', () => {
    const tickets = [new TicketTypeRequest('ADULT', 26)];
    expect(() => ticketService.purchaseTickets(1, ...tickets)).toThrow(InvalidPurchaseException);
  });

  test('throws error if CHILD/INFANT not accompanied by ADULT', () => {
    const tickets = [new TicketTypeRequest('CHILD', 1)];
    expect(() => ticketService.purchaseTickets(1, ...tickets)).toThrow(InvalidPurchaseException);
  });

  test('calculate total amount correctly', () => {
    const tickets = [
      new TicketTypeRequest('ADULT', 2),
      new TicketTypeRequest('CHILD', 1),
      new TicketTypeRequest('INFANT', 1)
    ];

    ticketService.purchaseTickets(1, ...tickets);
    expect(paymentService.makePayment).toHaveBeenCalledWith(1, 65);
  });

  test('reserve correct number of seats', () => {
    const tickets = [
      new TicketTypeRequest('ADULT', 2),
      new TicketTypeRequest('CHILD', 1),
      new TicketTypeRequest('INFANT', 1)
    ];

    ticketService.purchaseTickets(1, ...tickets);
    expect(seatService.reserveSeat).toHaveBeenCalledWith(1, 3);
  });
});
