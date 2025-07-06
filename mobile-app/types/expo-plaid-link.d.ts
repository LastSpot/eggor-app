declare module "@burstware/expo-plaid-link" {
  import { ReactNode } from "react";

  interface LinkSuccess {
    publicToken: string;
    metadata: {
      institution: {
        name: string;
        institution_id: string;
      };
      account: {
        id: string;
        name: string;
        type: string;
        subtype: string;
      };
    };
  }

  interface LinkExit {
    error?: {
      errorCode: string;
      errorMessage: string;
    };
    metadata: {
      status: string;
      institution?: {
        name: string;
        institution_id: string;
      };
    };
  }

  interface LinkEvent {
    eventName: string;
    metadata: Record<string, any>;
  }

  interface PlaidLinkProps {
    linkToken: string;
    onSuccess: (success: LinkSuccess) => void;
    onExit: (exit: LinkExit) => void;
    onEvent: (event: LinkEvent) => void;
    children: ReactNode;
  }

  const PlaidLink: React.FC<PlaidLinkProps>;
  export default PlaidLink;
}
