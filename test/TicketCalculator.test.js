import TicketCalculator from '../src/pairtest/services/TicketCalculator.js';
import TicketTypeRequest from '../src/pairtest/lib/TicketTypeRequest.js';

describe('TicketCalculator', () => {
  let calculator;

  beforeEach(() => {
    calculator = new TicketCalculator();
  });

  test('calculates total amount correctly', () => {
    const tickets = [
      new TicketTypeRequest('ADULT', 2),   
      new TicketTypeRequest('CHILD', 1),   
      new TicketTypeRequest('INFANT', 1)   
    ];

    const amount = calculator.calculateAmount(tickets);

    expect(amount).toBe(65);
  });

  test('calculates seat count excluding infants', () => {
    const tickets = [
      new TicketTypeRequest('ADULT', 2),
      new TicketTypeRequest('CHILD', 1),
      new TicketTypeRequest('INFANT', 3)
    ];

    const seats = calculator.calculateSeats(tickets);

    expect(seats).toBe(3); // ADULT + CHILD only
  });

  test('returns zero seats when only infants', () => {
    const tickets = [
      new TicketTypeRequest('INFANT', 2)
    ];

    const seats = calculator.calculateSeats(tickets);

    expect(seats).toBe(0);
  });
});
