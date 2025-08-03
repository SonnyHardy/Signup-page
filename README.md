# Signup Form Project

A modern, responsive signup form with client-side validation, password strength indicator, and social login options. The project features a clean, user-friendly interface built with HTML, CSS, and vanilla JavaScript.

## Features

- **Modern UI Design**: Clean and visually appealing interface with attention to UX principles
- **Responsive Layout**: Fully responsive design that works on all device sizes
- **Client-side Validation**: Real-time validation for email and password fields
- **Password Strength Indicator**: Visual indicator for password security strength
- **Social Login Options**: Integration with Google and GitHub login (frontend implementation only)
- **Password Visibility Toggle**: Option to show/hide password input
- **Success Modal**: Confirmation modal after successful signup
- **Accessibility Features**: Proper labels, focus states, and error messages

## Technologies Used

- HTML5
- CSS3
- Vanilla JavaScript
- DaisyUI/Tailwind CSS for UI components

## Project Structure

```
/
├── signup.html      # Main HTML file with signup form
├── style.css        # Custom CSS styles
├── script.js        # JavaScript for form validation and interactions
├── ui_ux_tips_guide.md  # Guide for UI/UX best practices
└── README.md        # Project documentation
```

## Installation

No installation needed. This is a static HTML project that can be run directly in a browser.

1. Clone the repository:
   ```bash
   git clone https://github.com/SonnyHardy/Signup-page.git
   ```

2. Open `signup.html` in your browser.

## Usage

### Form Validation

The form includes client-side validation for:
- Email format validation
- Password strength requirements:
  - Weak: Less than 8 characters
  - Medium: At least 8 characters with uppercase, lowercase, and a number
  - Strong: At least 10 characters with uppercase, lowercase, numbers, and special characters

### Social Login

The social login buttons (Google and GitHub) are implemented as frontend placeholders. In a production environment, these would be connected to the respective OAuth APIs.

## UI/UX Considerations

This project implements several UI/UX best practices:

- **Visual Hierarchy**: Clear distinction between primary and secondary elements
- **Feedback Mechanisms**: Real-time validation and visual feedback
- **Accessibility**: Proper labeling and error messages
- **Mobile-First Design**: Optimized for all screen sizes
- **User Flow**: Intuitive progression through the signup process

For more UI/UX guidelines, refer to the `ui_ux_tips_guide.md` file included in the project.

## Future Enhancements

- Backend integration for actual form submission
- OAuth implementation for social login

## License

This project is licensed under the MIT License. See the [LICENSE.md](LICENSE.md) file for details.