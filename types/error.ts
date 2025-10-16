export interface ErrorResponseInterface {
  success: boolean;
  message: string;
  errorCode?: string;
  details?: { field: string; issue: string }[];
}
