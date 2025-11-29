# Employee Management System

A modern, responsive Employee Management System built with React and Vite. This application allows you to manage team members, view their details, and filter them by department and status.

## Features

- **Employee Dashboard**: View all employees in a visually appealing Tile view or a detailed Grid view.
- **Search & Filtering**:
  - **Real-time Search**: Debounced search functionality to quickly find employees by name, role, or department.
  - **Advanced Filters**: Filter employees by Department (Engineering, Design, Product, Marketing) and Status (Active, Inactive, On Leave).
- **Detailed Views**: Click on any employee to view their full profile in a modal, including contact information and manager details.
- **Responsive Design**: Fully optimized for desktop, tablet, and mobile devices.
- **API Integration**: Fetches dynamic user data from [JSONPlaceholder](https://jsonplaceholder.typicode.com/) to simulate a real-world application environment.
- **SEO Optimized**: Includes basic SEO meta tags and Open Graph/Twitter Card support.

## Tech Stack

- **Frontend Framework**: [React](https://react.dev/)
- **Build Tool**: [Vite](https://vitejs.dev/)
- **Styling**: [Tailwind CSS](https://tailwindcss.com/)
- **Icons**: [Lucide React](https://lucide.dev/)

## Getting Started

Follow these steps to set up the project locally.

### Prerequisites

- Node.js (v18 or higher)
- npm or yarn

### Installation

1.  Clone the repository:
    ```bash
    git clone <repository-url>
    ```
2.  Navigate to the project directory:
    ```bash
    cd employee-management-frontend
    ```
3.  Install dependencies:
    ```bash
    npm install
    ```

### Running the Application

Start the development server:

```bash
npm run dev
```

Open your browser and visit `http://localhost:5173` (or the URL shown in your terminal).

### Building for Production

To build the application for production:

```bash
npm run build
```

The build artifacts will be stored in the `dist/` directory.

## License

This project is licensed under the MIT License.
