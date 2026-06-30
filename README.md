User Profile Management System
A sleek, single-page web interface designed for client-side profile administration. This module features real-time interactive field validation, modular validation styling toggles, and decoupled async data handling via a mock REST API integration ecosystem.

🚀 Key Features
Instant Field Validation: Evaluates content entries smoothly on structural input updates rather than exclusively pausing for submission triggers.

REST API Mock Integration: Processes inputs, marshals structured objects, and sends payloads to an external testing endpoint (JSONPlaceholder) utilizing asynchronous POST requests.

Smart UI Feedback Modules: Displays inline styling adjustments (.input-error / .input-success) dynamically across inputs, accompanied by clear error text descriptions.

Automated Interface Cleanup: Resets input spaces and clear status indicators efficiently upon completing a request transmission sequence.

📂 File Architecture
index.html – Provides structural form fields, matching input descriptions, error display anchors (<small class="error">), and a success alerting container.

style.css – Controls interactive form layout boundaries, active state properties, and custom alert aesthetics.

script.js – Stores form processing logic: registration rules, error text assignments, and asynchronous fetch requests
