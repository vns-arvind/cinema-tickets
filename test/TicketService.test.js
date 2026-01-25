import { jest } from '@jest/globals';
import TicketService from '../src/pairtest/TicketService.js';
import TicketTypeRequest from '../src/pairtest/lib/TicketTypeRequest.js';
import InvalidPurchaseException from '../src/pairtest/lib/InvalidPurchaseException.js';

describe('TicketService', () => {
  let ticketService;
  let paymentInstance;
  let seatReservationInstance;

  beforeEach(() => {
    paymentInstance = { makePayment: jest.fn() };
    seatReservationInstance = { reserveSeat: jest.fn() };

    ticketService = new TicketService(paymentInstance, seatReservationInstance);
  });

  test('throws error if accountId is invalid', () => {
    expect(() => ticketService.purchaseTickets(0)).toThrow(InvalidPurchaseException);
  });

  test('throw exception if no ticket types provided', () => {
    expect(() => ticketService.purchaseTickets(1)).toThrow(InvalidPurchaseException);
  });

  test('throw error if total number of ticket is more than 25', () => {
    const tickets = [new TicketTypeRequest('ADULT', 26)];
    expect(() => ticketService.purchaseTickets(1, ...tickets)).toThrow(InvalidPurchaseException);
  });

  test('throw exception if CHILD or INFANT not accompanied by ADULT', () => {
    const tickets = [new TicketTypeRequest('CHILD', 1)];
    expect(() => ticketService.purchaseTickets(1, ...tickets)).toThrow(InvalidPurchaseException);
  });

  test('calculate correct total amount', () => {
    const tickets = [
      new TicketTypeRequest('ADULT', 2),
      new TicketTypeRequest('CHILD', 1),
      new TicketTypeRequest('INFANT', 1)
    ];

    ticketService.purchaseTickets(1, ...tickets);

    expect(paymentInstance.makePayment).toHaveBeenCalledWith(1, 65);
  });

  test('correct seat reservations', () => {
    const tickets = [
      new TicketTypeRequest('ADULT', 2),
      new TicketTypeRequest('CHILD', 1),
      new TicketTypeRequest('INFANT', 1)
    ];

    ticketService.purchaseTickets(1, ...tickets);

    expect(seatReservationInstance.reserveSeat).toHaveBeenCalledWith(1, 3);
  });
});
