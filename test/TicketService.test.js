import TicketService from '../src/pairtest/TicketService';
import InvalidPurchaseException from '../src/pairtest/lib/InvalidPurchaseException';

describe('TicketService', () => {
  test('throws error if accountId is invalid', () => {
    const ticketService = new TicketService();

    expect(() => {
        ticketService.purchaseTickets(0);
    }).toThrow(InvalidPurchaseException);

})});