# Eggor API

Welcome to the backend for all Eggor applications. This service handles critical operations, including Plaid integration for financial data services and other third-party integrations.

While user authentication is initiated by Supabase on the frontend, this backend manages all subsequent business logic and data processing.

## Tech Stack

This backend is built with a modern and robust technology stack:

-   **Framework**: [FastAPI](https://fastapi.tiangolo.com/)
-   **Database & Authentication**: [Supabase](https://supabase.com/)
-   **Financial Data Integration**: [Plaid](https://plaid.com/)
-   **Rate Limiting**: [slowapi](https://github.com/laurents/slowapi)
-   **Deployment**: [Railway](https://railway.app/)

## Documentation

For setup, configuration, Poetry workflow, and commands, see the [**docs**](./docs/README.md) directory. Quick start:

```bash
# from repo root
poetry --directory backend env use 3.13.7
poetry --directory backend install
poetry --directory backend run fastapi dev
```

## Contact

If you have any questions or find the documentation insufficient, please contact the creator, Michael, at [anhminhle402@gmail.com](mailto:anhminhle402@gmail.com).
