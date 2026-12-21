import { TokenErrorHandler } from "@/errorHandlers/TokenErrorHandler";
import { ResponseErrorHandler } from "@/errorHandlers/ResponseErrorHandler";
import { ApiService } from "./ApiService";

import type { MethodApi } from "@/pages/Dashboard/Dashboard.data";

export class ApiHandler {

  static createInstance(endpoint: string, token?: string): ApiService {
    if(token) {
      TokenErrorHandler.verifyToken(token);
    }
    return new ApiService(endpoint, token);
  }

  static async request<TData, TBody>(
    apiService: ApiService, 
    method: MethodApi, 
    bodyObject?: TBody
  ): Promise<TData> {
    const response = await apiService.fetchApi<TBody>(method, bodyObject);
    const data = await response.json();

    ResponseErrorHandler.verifyHTTPResponse(response, data);

    return data as TData;
  }
}