# Freelancer Booking Portal

A sleek and modern web application for a freelancer to showcase their services and allow clients to book meetings directly. It features a clean landing page, an intuitive booking form with validation, a mock calendar view, and a theme toggle for dark/light mode.

## Features

- **Hero Section**: Introduces the freelancer.
- **Portfolio Showcase**: Displays recent projects.
- **Booking Form**: Allows clients to book meetings.
-   - Includes validation for all fields.
-   - Integrates with EmailJS to send booking requests.
- **Mock Calendar**: Shows unavailable slots.
- **Confirmation Page**: Confirms successful bookings.
- **Responsive Design**: Looks great on all devices.
- **Dark/Light Mode**: User-selectable theme.

## Project Structure

This project follows a standard React application structure.

```
/
|-- src/
|   |-- components/
|   |-- context/
|   |-- pages/
|   |-- App.tsx
|   |-- index.tsx
|   |-- types.ts
|-- .gitignore
|-- index.html
|-- metadata.json
|-- package.json
|-- README.md
|-- tsconfig.json
```

## Setup & Running Locally

This project uses CDN-hosted dependencies via an `importmap` in `index.html`, so there's no build step required.

### Prerequisites

- A modern web browser.
- An EmailJS account to get your own `serviceID`, `templateID`, and `publicKey`.

### Configuration

1.  **EmailJS**:
    - Sign up at [EmailJS](https://www.emailjs.com/).
    - Create a new email service and a new email template.
    - Find your `Service ID`, `Template ID`, and `Public Key`.
    - Update these values in `src/components/BookingForm.tsx`:
      ```javascript
      const serviceID = 'YOUR_SERVICE_ID';
      const templateID = 'YOUR_TEMPLATE_ID';
      const publicKey = 'YOUR_PUBLIC_KEY';
      ```

### Running the App

You can run this project using any simple static file server.

1.  **Install a server (if you don't have one)**:
    ```bash
    npm install -g serve
    ```
2.  **Start the server from the project root**:
    ```bash
    serve .
    ```
3. Open your browser and navigate to the URL provided by the server (e.g., `http://localhost:3000`).

## Tech Stack

- **React**: For building the user interface.
- **React Router**: For client-side routing.
- **TypeScript**: For static typing.
- **Tailwind CSS**: For styling (via CDN).
- **EmailJS**: For handling form submissions via email.
