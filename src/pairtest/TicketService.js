import TicketTypeRequest from './lib/TicketTypeRequest.js';
import InvalidPurchaseException from './lib/InvalidPurchaseException.js';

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
  }
}