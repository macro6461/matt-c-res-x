import { resApi } from "../api/ResApi";
import { ApiResponse, Reservation } from "../interfaces/Reservation";
import { factoryCleanseRawResponse } from "../services/ResServices";

export const ResFactory = {
  async getReserverations(date: string): Promise<ApiResponse<Reservation[]>> {
    const resData = await resApi.getReservations(date);
    if (resData.error) {
      return { data: null, error: resData.error };
    }
    try {
      const reservations = resData.data
        ? factoryCleanseRawResponse(resData.data)
        : [];
      return { data: reservations, error: null };
    } catch (e) {
      return { data: null, error: "Data processing error." };
    }
  },
};
