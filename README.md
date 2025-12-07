# OMR System

This project is a complete Optical Mark Recognition (OMR) system built using HTML, CSS, JavaScript, and Google Apps Script. It allows students to fill out OMR forms, and provides an admin interface for managing test settings and answer keys.

## Project Structure

```
omr-system
├── src
│   ├── html
│   │   ├── index.html        # OMR form for students
│   │   ├── login.html        # Admin login page
│   │   └── upload.html       # Admin page for uploading answer sheets
│   ├── js
│   │   └── main.js           # Frontend logic for handling interactions
│   └── css
│       └── styles.css        # Styles for the application
├── backend
│   └── appsscript.gs         # Google Apps Script backend functions
├── config
│   └── settings.json         # Configuration settings for Google Sheets and Drive
└── README.md                 # Project documentation
```

## Features

- **Student OMR Form**: Collects student details and dynamically generates questions based on selected test codes.
- **Admin Login**: Secure access for administrators to manage test settings and upload answer keys.
- **CSV Upload**: Allows admins to upload answer key CSV files and validate their contents.
- **Evaluation**: Automatically evaluates student responses and calculates scores based on provided answer keys.
- **PDF Generation**: Generates a downloadable PDF response for students after submission.

## Setup Instructions

1. **Clone the Repository**: 
   ```
   git clone <repository-url>
   ```

2. **Open the Project**: Navigate to the project directory.

3. **Configure Google Apps Script**: 
   - Open the `backend/appsscript.gs` file and set up the necessary Google Sheets and Drive API access.

4. **Deploy the Web App**: 
   - Deploy the Google Apps Script as a web app to handle form submissions and data processing.

5. **Access the Application**: 
   - Open `src/html/index.html` in a web browser to access the OMR form.

## Usage

- Students can fill out the OMR form by entering their details and selecting the appropriate options.
- Admins can log in using their credentials to manage tests and upload answer keys.
- After submission, students can download their response as a PDF.

## Additional Information

- Ensure that the Google Sheet ID and folder ID in `config/settings.json` are correctly set up for the application to function properly.
- The project is designed to be mobile-responsive and features a clean, modern card UI for a better user experience.

For any issues or contributions, please refer to the project's issue tracker or contact the project maintainer.