export type TokenResponse = {
  token: string;
}
export type BodyObject = {
  email: string;
  password: string;
}

export type ErrorInfoObject = {
  titleError: string;
  statusError?: number;
  messageError: string;
  dataError?: object;
}