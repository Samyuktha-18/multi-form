# Form-Heavy Workflow App

A multi-step form built with Next.js App Router, designed for handling complex data entry like healthcare requests or grievances.

## 🚀 Tech Stack
- **Framework**: [Next.js 15 (App Router)](https://nextjs.org/)
- **Styling**: [Material UI (MUI)](https://mui.com/)
- **Validation**: [Zod](https://zod.dev/)
- **State Management**: React `useState` + LocalStorage Persistence
- **Forms**: [React Hook Form](https://react-hook-form.com/)
- **Language**: [TypeScript](https://www.typescriptlang.org/)

## ✨ Key Features
- **Multi-step Navigation**: Sequential form steps with Next/Back logic.
- **Validation per Step**: Each step is validated using Zod before proceeding.
- **Save/Restore Draft**: Progress is automatically saved to LocalStorage, allowing users to return later.
- **Review & Submit Page**: A summary view for users to verify their data before final submission.
- **Server Actions**: Final submission is handled via Next.js Server Actions for robust handling.
- **Clean Architecture**: Organized folder structure following App Router best practices.

## 🛠️ Setup Instructions

1. **Clone the repository**:
   ```bash
   git clone <repo-url>
   cd form-workflow-app
   ```

2. **Install dependencies**:
   ```bash
   npm install
   ```

3. **Run the development server**:
   ```bash
   npm run dev
   ```

4. **Access the application**:
   Open [http://localhost:3000](http://localhost:3000) in your browser.

## 📂 Project Structure
- `app/`: Next.js App Router pages and layouts.
- `components/`: Reusable UI components and form steps.
- `lib/`:
  - `actions/`: Server Actions for form submission.
  - `schemas/`: Zod validation schemas for each step.
  - `store/`: Logic for saving/restoring form drafts.
  - `theme.ts`: Custom MUI theme and branding.

## 📝 Implementation Details
- **Step Persistence**: The `formStore` utility manages the `localStorage` interactions, ensuring that data is persisted between page reloads or browser restarts. This is handled using a simple custom utility rather than complex state libraries like Zustand or Context, keeping the implementation lightweight and focused.
- **Server Validation**: While client-side validation provides immediate feedback, the `submitForm` Server Action performs a final validation check on the server to ensure data integrity.
