
import InvalidPurchaseException from './lib/InvalidPurchaseException.js';

const PRICES = {
  ADULT: 25,
  CHILD: 15,
  INFANT: 0
};

export default class TicketService {
  constructor(paymentService, seatService) {
    this.paymentService = paymentService;
    this.seatService = seatService;
  }

  purchaseTickets(accountId, ...ticketTypeRequests) {
    if (!Number.isInteger(accountId) || accountId <= 0) {
      throw new InvalidPurchaseException('Invalid accountId');
    }

    if (ticketTypeRequests.length === 0) {
      throw new InvalidPurchaseException('No tickets requested');
    }

    const totalNumberOfTickets = ticketTypeRequests.reduce((total, req) => total + req.getNoOfTickets(), 0);
    if (totalNumberOfTickets > 25) {
      throw new InvalidPurchaseException('Too many tickets');
    }

    const numberOfAdults = ticketTypeRequests
      .filter(req => req.getTicketType() === 'ADULT')
      .reduce((total, req) => total + req.getNoOfTickets(), 0);

    const numberOfChildAndInfants = ticketTypeRequests
      .filter(req => req.getTicketType() === 'CHILD' || req.getTicketType() === 'INFANT')
      .reduce((total, req) => total + req.getNoOfTickets(), 0);

    if (numberOfAdults === 0 && numberOfChildAndInfants > 0) {
      throw new InvalidPurchaseException('ADULT is mandatory for CHILD and INFANT tickets');
    }

    const totalAmountToPay = ticketTypeRequests.reduce(
      (sum, req) => sum + PRICES[req.getTicketType()] * req.getNoOfTickets(),
      0
    );

    this.paymentService.makePayment(accountId, totalAmountToPay);

    const seatsToReserve = ticketTypeRequests
      .filter(req => req.getTicketType() !== 'INFANT')
      .reduce((s, r) => s + r.getNoOfTickets(), 0);

    this.seatService.reserveSeat(accountId, seatsToReserve);
  }
}
