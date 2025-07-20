import { Configuration, PlaidApi, PlaidEnvironments } from "plaid";
// import { getEnviroment } from "@/lib/utils";

// const environment = getEnviroment();

const configuration = new Configuration({
  basePath:
    // environment === "prod"
    //   ? PlaidEnvironments.production
    //   : PlaidEnvironments.sandbox,
    PlaidEnvironments.sandbox,
  baseOptions: {
    headers: {
      "PLAID-CLIENT-ID": process.env.PLAID_CLIENT_ID!,
      "PLAID-SECRET":
        // environment === "prod"
        //   ? process.env.PLAID_PROD_SECRET!
        //   : process.env.PLAID_SANDBOX_SECRET!,
        process.env.PLAID_SANDBOX_SECRET!,
    },
  },
});

export const plaidClient = new PlaidApi(configuration);
