import TicketService from '../src/pairtest/TicketService';
import InvalidPurchaseException from '../src/pairtest/lib/InvalidPurchaseException';
import TicketTypeRequest from '../src/pairtest/lib/TicketTypeRequest';
import TicketPaymentService from '../src/thirdparty/paymentgateway/TicketPaymentService.js';

jest.mock('../src/thirdparty/paymentgateway/TicketPaymentService.js', ()=>{
    return jest.fn().mockImplementation(() => ({
        nakePayment:jest.fn()
    }));
});

describe('TicketService', () => {

  test('throws error if accountId is invalid', () => {
    const ticketService = new TicketService();

    expect(() => {
        ticketService.purchaseTickets(0);
    }).toThrow(InvalidPurchaseException);

})

  test('throw exception if ticket type is invalid',() =>{
    const ticketService = new TicketService();

    expect(() => {
        ticketService.purchaseTickets(1);
    }).toThrow(InvalidPurchaseException);
  });

  test('throw error if total number of ticket is more than 25',()=>{
    const ticketService = new TicketService();

    const numberOfTicketsRequested = [
        new TicketTypeRequest('ADULT', 26)
    ];

    expect(()=>{
        ticketService.purchaseTickets(1, ...numberOfTicketsRequested);
    }).toThrow(InvalidPurchaseException);
  });

  test('throw exception if CHILD and INFANT not going with ADULT', ()=>{
    const ticketService = new TicketService();

    const requests = [new TicketTypeRequest('INFANT',5), new TicketTypeRequest('CHILD', 3)];

    expect(()=>{
        ticketService.purchaseTickets(1,...requests);
    }).toThrow(InvalidPurchaseException);
  })

  test('Caculate correct total amount', () => {
    const ticketService = new TicketService();

    const requests = [new TicketTypeRequest('ADULT', 2),
                      new TicketTypeRequest('CHILD', 1),
                      new TicketTypeRequest('INFANT',1)
                     ];

    ticketService.purchaseTickets(1, ...requests);

    const ticketPaymentServiceInstance = new TicketPaymentService.mock.instances[0];

    expect(ticketPaymentServiceInstance.makePayment).toHaveBeenCalledWith(1, 65);
  });
});