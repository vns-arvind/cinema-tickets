export default class TicketService {
  constructor({ validator, calculator, paymentService, seatService }) {
    this.validator = validator;
    this.calculator = calculator;
    this.paymentService = paymentService;
    this.seatService = seatService;
  }

  purchaseTickets(accountId, ...ticketRequests) {
    this.validator.validate(accountId, ticketRequests);

    const totalAmount = this.calculator.calculateAmount(ticketRequests);
    this.paymentService.makePayment(accountId, totalAmount);

    const seatsToReserve = this.calculator.calculateSeats(ticketRequests);
    this.seatService.reserveSeat(accountId, seatsToReserve);
  }
}
