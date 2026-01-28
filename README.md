# Cinema Tickets - JavaScript

A coding exercise demonstrating ticket purchase validation, calculation, and seat reservation for a cinema booking system.

## Project Overview

This project implements a `TicketService` that handles:
- **Validation** - Validates account ID, ticket types, and purchase rules
- **Calculation** - Calculates total ticket prices
- **Payment** - Processes payments through a payment gateway
- **Seat Reservation** - Reserves seats based on ticket quantities

## Requirements

- Node.js >= 20.9.0
- npm

## Business Rules
1- Account ID must be valid (> 0)
2- At least one ticket must be requested
3- Maximum 25 tickets per purchase
4- CHILD and INFANT tickets must be accompanied by at least one ADULT ticket
5- INFANT tickets do not require a seat

## Installation

```bash
npm install

