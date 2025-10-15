// src/types.d.ts

// Declare the global CyberSource object injected by the external script
declare global {
  interface Window {
    CyberSource?: {
      Flex: new (jwt: string) => {
        microform: (config?: any) => MicroformInstance;
      };
    };
  }
}

// Minimal type definition for the Microform instance methods we use
interface MicroformInstance {
  createField: (
    type: "number" | "securityCode",
    options: any
  ) => MicroformField;
  createToken: (data: any, callback: (err: any, token: string) => void) => void;
}

interface MicroformField {
  load: (selector: string) => void;
}
