interface ImportMetaEnv {
  /** SHA-1 (hex) of the password. Unset: no lock screen. Set in the Pages deploy workflow. */
  readonly VITE_GATE_SHA1?: string;
}
