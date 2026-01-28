import { TICKET_PRICES } from '../../config/ticketPrices.js';

export default class TicketCalculator {
  calculateAmount(ticketRequests) {
    return ticketRequests.reduce(
      (sum, t) => sum + TICKET_PRICES[t.getTicketType()] * t.getNoOfTickets(),
      0
    );
  }

  calculateSeats(ticketRequests) {
    return ticketRequests
      .filter(t => t.getTicketType() !== 'INFANT')
      .reduce((sum, t) => sum + t.getNoOfTickets(), 0);
  }
}
