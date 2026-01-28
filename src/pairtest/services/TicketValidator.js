import InvalidPurchaseException from '../lib/InvalidPurchaseException.js';

export default class TicketValidator {
  validate(accountId, ticketRequests) {
    if (!Number.isInteger(accountId) || accountId <= 0) {
      throw new InvalidPurchaseException('Invalid accountId');
    }

    if (!ticketRequests || ticketRequests.length === 0) {
      throw new InvalidPurchaseException('No tickets requested');
    }

    const totalTickets = ticketRequests.reduce(
      (sum, t) => sum + t.getNoOfTickets(),
      0
    );

    if (totalTickets > 25) {
      throw new InvalidPurchaseException('Too many tickets');
    }

    const adults = ticketRequests
      .filter(t => t.getTicketType() === 'ADULT')
      .reduce((sum, t) => sum + t.getNoOfTickets(), 0);

    const childrenOrInfants = ticketRequests
      .filter(t => t.getTicketType() === 'CHILD' || t.getTicketType() === 'INFANT')
      .reduce((sum, t) => sum + t.getNoOfTickets(), 0);

    if (adults === 0 && childrenOrInfants > 0) {
      throw new InvalidPurchaseException('ADULT is mandatory for CHILD and INFANT tickets');
    }
  }
}
