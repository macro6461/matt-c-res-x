import { ApiResponse, RawReservationResponse } from "../interfaces/Reservation";

const BASE_URL = "http://localhost:3000";

class ResApi {
  async getReservations(
    date: string,
  ): Promise<ApiResponse<RawReservationResponse>> {
    try {
      const rawRes = await fetch(`${BASE_URL}/reservations?date=${date}`);
      const data = await rawRes.json();
      if (!rawRes.ok) {
        return {
          data: null,
          error: data.error || "Failed to fetch reservations",
        };
      }

      return { data, error: null };
    } catch (e) {
      return {
        data: null,
        error: "Network error. Please check your connection.",
      };
    }
  }
}

export const resApi = new ResApi();
