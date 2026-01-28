export default class TicketTypeRequest {
  #type;
  #noOfTickets;
  #validTypes = ['ADULT', 'CHILD', 'INFANT'];

  constructor(type, noOfTickets) {
    if (!this.#validTypes.includes(type)) {
      throw new TypeError(`type must be ${this.#validTypes.join(', ')}`);
    }
    if (!Number.isInteger(noOfTickets) || noOfTickets < 0) {
      throw new TypeError('noOfTickets must be a non-negative integer');
    }
    this.#type = type;
    this.#noOfTickets = noOfTickets;
  }

  getTicketType() {
    return this.#type;
  }

  getNoOfTickets() {
    return this.#noOfTickets;
  }
}
