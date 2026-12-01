# Youbloom Assignment

## Tech Stack

- **React.js** – Building the user interface and reusable components.
- **CSS** – Styling and responsive design.
- **Vite** – Development server and build tool.
- **Vitest** – Running component tests.
- **React Testing Library** – Rendering components and testing user interactions.
- **User Event** – Simulating user interactions such as typing, clicking, and selecting options.
- **Jest DOM** – Providing additional DOM matchers for assertions.

## Project Structure

```text
YouBloom/
│
│
├── src/
│   ├── assets/
│   │   ├── img1.jpg
│   │   └── img2.jpg
│   │
│   ├── components/
│   │   ├── Fetch_Data.jsx
│   │   ├── Front_sec.jsx
│   │   ├── OTP.jsx
│   │   ├── Phone_number_input.jsx
│   │   └── Product_details.jsx
│   │
│   ├── pages/
│   │   ├── Home.jsx
│   │   └── Login_page.jsx
│   │
│   ├── style/
│   │   ├── front_comp.css
│   │   ├── home_page.css
│   │   └── login_page.css
│   │
│   ├── tests/
│   │   ├── phone_numnber_inp.test.jsx
│   │   └── setup.test.jsx
│   │
│   ├── App.jsx
│   ├── index.css
│   └── main.jsx
│
├── .gitignore
├── eslint.config.js
├── index.html
├── package.json
├── package-lock.json
├── README.md
|__ setupTests.js
└── vite.config.js
```


## Testing

Tests were implemented for the **Phone Number Input Component** (`Phone_number_input.jsx`) using Vitest and React Testing Library.

The test cases cover:

- Displaying an error when the phone number field is empty.
- Displaying an error when the phone number contains fewer than 10 digits.
- Allowing only numeric characters in the phone number field.
- Restricting the input to a maximum of 10 digits.
- Calling the `onLogin` callback when a valid phone number is submitted.
- Allowing users to select a different country code.
- Clearing the error message when the user edits the phone number.

### Running Tests

Install the dependencies:

```bash
npm install
```

Run all tests:

```bash
npm test
```

Run tests in watch mode:

```bash
npm run test:watch
```

### Test Results

All 7 test cases for the Phone Number Input Component pass successfully.
