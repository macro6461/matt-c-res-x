import moment, { Moment } from "moment-modification-rn";
import { RawReservationResponse, Reservation } from "../interfaces/Reservation";

export const factoryCleanseRawResponse = (data: RawReservationResponse) => {
  return data.default || Object.values(data);
};

export const getToday = () => {
  return new Date().toISOString().split("T")[0];
};

export const formatSelectedDate = (date: Moment) => {
  const formattedDate = date.format("YYYY-MM-DD");

  return formattedDate;
};

export const formatDateLong = (dateString: string) => {
  return moment(dateString).format("dddd, MMM D");
};

export const formatTo12Hour = (time24: string) => {
  return moment(time24, "HH:mm").format("h:mm A");
};

export const handleSearchFilter = (data: Reservation[], query: string) => {
  const lowerQuery = query.toLowerCase();

  return data.filter((res) => {
    return (
      res.guest_name.toLowerCase().includes(lowerQuery) ||
      res.email.toLowerCase().includes(lowerQuery) ||
      res.reservation_id.toLowerCase().includes(lowerQuery) ||
      res.reservation_title.toLowerCase().includes(lowerQuery)
    );
  });
};

export const debounce = (func: Function, delay: number) => {
  let timeoutId: ReturnType<typeof setTimeout>;
  return (...args: any[]) => {
    clearTimeout(timeoutId);
    timeoutId = setTimeout(() => {
      func.apply(null, args);
    }, delay);
  };
};
