# Field Ops - Equipment Inspection Web Application

This is a full-stack web application designed for a field service scenario. It allows operators to log in, view their assigned equipment fleet on a dashboard styled similarly to the "Industrial Precision" UI, and perform an inspection checklist which includes capturing a photo with their device's camera.

## Features

- **Responsive Web UI**: Built with HTML, CSS, and JS. Closely matches the user-provided UI with proper typography (Inter font), precise color palette mapping (Dark green header `#0B3E2F`, pastel green accents, red alert text), and CSS grid-based flex layout.
- **Node.js API Server**: An Express server providing mock endpoints for login, equipment, and form submission.
- **Equipment Dashboard**: Displays dynamic data mimicking real equipment conditions (Passed, Maintenance Due, Alerts).
- **Inspection Form**: Handles state for the selected equipment and presents the user with checklist options (Safety, Condition).
- **Camera Integration**: Uses the HTML5 `navigator.mediaDevices` API (WebRTC) to allow the user to open their back-facing camera, capture a photo onto an HTML `<canvas>`, create a Base64 string, preview it, and bundle it with the API payload.

## Setup Instructions

### Prerequisites
- Node.js (v14 or higher)
- A modern web browser (Chrome, Safari, Edge, Firefox)
- *Note on Camera:* Browsers block camera access on non-secure origins. Ensure you are accessing this application either on `http://localhost` (which is considered secure) or via HTTPS.

### Installation

1. Navigate to the project directory:
   ```bash
   cd c:\Parithi\tt
   ```

2. Install the necessary Node.js dependencies:
   ```bash
   npm install
   ```

### Running the Application

1. Start the Express server:
   ```bash
   node server.js
   ```

2. Open your web browser and navigate to:
   [http://localhost:3000](http://localhost:3000)

## Usage Walkthrough

1. **Login Page**: You will see a login page. Enter any email address and password (the current mock authentication accepts anything). Click "Sign In".
2. **Dashboard**: You will be redirected to the Equipment Fleet page. This features the stat cards and equipment items.
3. **Start Inspection**: Click the "START INSPECTION" button on any equipment card.
4. **Inspection Form**:
   - Answer the Yes/No condition and safety questions.
   - Click "Open Camera", grant the browser camera permissions, and click "Capture Photo".
   - You can also "Retake" if necessary.
   - Enter optional remarks.
   - Click "Submit Inspection".
5. Observe the notification pop-up. The server console will print the received payload (including the `imageBase64` string if you captured an image).

## Project Structure
- `server.js`: Express mapping and API logical layer.
- `public/`: Serve statically to frontend.
  - `index.html`: Login view.
  - `dashboard.html`: The main grid interface view.
  - `inspection.html`: The form and camera view.
  - `css/style.css`: All the styling rules making up the UI/UX.
  - `js/app.js`: Connects HTML interactions with our `fetch` API calls.
  - `js/camera.js`: Connects `<video>` and `<canvas>` to browser hardware.
