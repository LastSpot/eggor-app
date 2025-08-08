# 🥚 Eggor Project

Welcome to the official repository for the Eggor cashback application. This monorepo contains the source code for the entire platform, which is divided into three main components: a backend service, a mobile application, and a web application.

## 📂 Project Structure

The repository is organized into the following directories:

| Directory                      | Description                                                                                                                                                                          |
| ------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| [`backend/`](./backend/)       | The core API for the Eggor platform, built with FastAPI. It handles all business logic, user management, financial data integration with Plaid, and communication with the database. |
| [`mobile-app/`](./mobile-app/) | The primary user-facing mobile application, built with React Native and Expo. This is the main interface for users to interact with the cashback service.                            |
| [`web-app/`](./web-app/)       | A web-based application built with Next.js. It currently serves auxiliary functions such as password resets and displaying legal pages.                                              |

## 🛠️ Technology Stack

This project leverages a modern technology stack to deliver a robust and scalable platform:

-   **Backend**: [FastAPI](https://fastapi.tiangolo.com/) (Python)
-   **Mobile App**: [React Native](https://reactnative.dev/) with [Expo](https://expo.dev/)
-   **Web App**: [Next.js](https://nextjs.org/) (React)
-   **Database**: [Supabase](https://supabase.com/) (PostgreSQL)
-   **Financial Integration**: [Plaid](https://plaid.com/)

## 🚀 Getting Started

To get started with a specific part of the project, please navigate to its corresponding directory and consult its `README.md` file for detailed setup and usage instructions.
