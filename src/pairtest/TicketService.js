import TicketTypeRequest from './lib/TicketTypeRequest.js';
import InvalidPurchaseException from './lib/InvalidPurchaseException.js';
import TicketPaymentService from '../../src/thirdparty/paymentgateway/TicketPaymentService.js';
import SeatReservationService from '../../src/thirdparty/seatbooking/SeatReservationService.js';

const PRICES = {
    ADULT: 25,
    CHILD: 15,
    INFANT:0
  };

export default class TicketService {  
  /**
   * Should only have private methods other than the one below.
   */

  purchaseTickets(accountId, ...ticketTypeRequests) {
    if(!Number.isInteger(accountId) || accountId <=0)
    throw new InvalidPurchaseException('Invalid accountId');

    if(ticketTypeRequests.length === 0)
      throw new InvalidPurchaseException('No tickets requested');

     const totalNumberOfTickets = ticketTypeRequests.reduce((total, request) => 
      total + request.getNoOfTickets(),0);  

     if(totalNumberOfTickets > 25){
      throw new InvalidPurchaseException('Too many tickets');
     }
      const numberOfAdults = ticketTypeRequests
                              .filter(request => request.getTicketType()==='ADULT')
                              .reduce((total, request) => total+request.getNoOfTickets(),0);

      const numberOfChildAndInfants = ticketTypeRequests
                              .filter(request => request.getTicketType()==='CHILD' 
                                               || request.getTicketType()==='INFANT')
                              .reduce((total, request) => total+request.getNoOfTickets(),0);
     
      if(numberOfAdults === 0 && numberOfChildAndInfants > 0){
        throw new InvalidPurchaseException('ADULT is mandatory for CHILD and INFANT tickets');
      }

      const totalAmountToPay = ticketTypeRequests.reduce((sum, request) => 
                                                  sum + PRICES[request.getTicketType()] * request.getNoOfTickets(),0);

      const paymentService = new TicketPaymentService();
      paymentService.makePayment(accountId, totalAmountToPay);

      const seatsToReserve = ticketTypeRequests
                          .filter(r => r.getTicketType() !== 'INFANT')
                          .reduce((s, r) => s + r.getNoOfTickets(), 0);

      const seatService = new SeatReservationService();
      seatService.reserveSeat(accountId, seatsToReserve);
  }
}