export interface AuthError {
  message: string;
}

export interface AuthFormState {
  error?: string;
  success?: string;
  loading: boolean;
}
