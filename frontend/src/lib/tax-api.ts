import api from './api';

export interface SaveCTCRequest {
  annualCTC: number;
}

export interface SaveCTCResponse {
  annualCTC: number;
  message: string;
}

export interface GetCTCResponse {
  annualCTC: number | null;
}

export const taxApi = {
  saveCTC: async (data: SaveCTCRequest): Promise<SaveCTCResponse> => {
    const response = await api.post<SaveCTCResponse>('/tax/ctc', data);
    return response.data;
  },

  getCTC: async (): Promise<GetCTCResponse> => {
    const response = await api.get<GetCTCResponse>('/tax/ctc');
    return response.data;
  },
};
