/// <reference types="vite/client" />
/// <reference types="vite-plugin-pwa/client" />

interface ImportMetaEnv {
  /** SHA-1 of the lock-screen password, set by the Pages workflow. */
  readonly VITE_GATE_SHA1?: string;
  /** WhatsApp number for the "talk to Eran" pill, digits only; a repo variable, never committed. */
  readonly VITE_CONTACT_WHATSAPP?: string;
}
