# Open2View Test Notes App

A modern, responsive notes application built with Rails 8 and Tailwind CSS. This app allows users to create, edit, and share notes with a clean, intuitive interface.

## Features

- **User Authentication**: Secure sign-up and sign-in with Devise
- **Note Management**: Create, edit, and delete personal notes
- **Public Sharing**: Share notes publicly with the community
- **Markdown Support**: Write rich content with full markdown formatting
- **Responsive Design**: Beautiful UI that works on all devices
- **Custom Styling**: Clean, maintainable CSS using custom Tailwind classes

## Getting Started

### Prerequisites

- **Ruby**: 3.2.0 or higher
- **Rails**: 8.0.2.1
- **Node.js**: 18.0 or higher
- **Yarn**: For managing JavaScript dependencies
- **PostgreSQL**: Database (or SQLite for development)

### Installation

1. **Clone the repository**
   ```bash
   git clone https://github.com/stewartoliver/open2view_test_notes.git
   cd open2view_test_notes
   ```

2. **Install Ruby dependencies**
   ```bash
   bundle install
   ```

3. **Install JavaScript dependencies**
   ```bash
   yarn install
   ```

4. **Set up the database**
   ```bash
   bin/rails db:create
   bin/rails db:migrate
   bin/rails db:seed
   ```

5. **Start the development server**
   ```bash
   bin/dev
   ```

The app will be available at `http://localhost:3000`

## Design System

This app uses a custom Tailwind CSS component library to maintain consistency and reduce repetition:

- **Custom Button Variants**: Primary, secondary, danger, and inline variants
- **Card Components**: Consistent card layouts with headers, content, and actions
- **Navigation**: Clean, responsive navigation with active states
- **Status Badges**: Visual indicators for public/private notes
- **Typography**: Consistent text sizing and spacing throughout

## Architecture

- **Backend**: Rails 8 with Devise for authentication
- **Frontend**: ERB templates with custom Tailwind CSS
- **Database**: PostgreSQL with Active Record
- **Styling**: Custom CSS classes built on Tailwind CSS
- **JavaScript**: Modern ES6+ with esbuild

## Usage

1. **Sign up** for a new account or **sign in** if you already have one
2. **Create notes** from the "My Notes" page
3. **Browse public notes** from the home page
4. **Edit and manage** your personal notes
5. **Share notes publicly** by toggling the public/private setting
---

Built with ❤️ using Rails 8 and Tailwind CSS
