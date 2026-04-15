import { action, makeObservable, observable, runInAction } from "mobx";
import { ResFactory } from "../factory/ResFactory";
import { Reservation } from "../interfaces/Reservation";
import {
    debounce,
    formatSelectedDate,
    getToday,
    handleSearchFilter,
} from "../services/ResServices";

class ResStore {
  reservations: Reservation[] = [];
  filteredReservations: Reservation[] = [];
  search: string = "";
  selectedDate: string = getToday();
  loading: boolean = false;
  error: string = "";

  constructor() {
    makeObservable(this, {
      search: observable,
      reservations: observable,
      filteredReservations: observable,
      selectedDate: observable,
      error: observable,
      getReservations: action,
      handleSearch: action,
      selectDate: action,
    });
  }

  private applyFilter = debounce((query: string) => {
    const results = handleSearchFilter(this.reservations, query);
    runInAction(() => {
      this.filteredReservations = results;
    });
  }, 300); // 300ms delay

  handleSearch = (query: string) => {
    runInAction(() => {
      this.search = query;
      this.applyFilter(query);
    });
  };

  showError = (error: string) => {
    runInAction(() => {
      this.error = error;
    });
    setTimeout(() => {
      runInAction(() => {
        this.error = "";
      });
    }, 5000);
  };

  selectDate = (date: moment.Moment) => {
    runInAction(() => {
      this.selectedDate = formatSelectedDate(date);
    });
    (async () => await this.getReservations())();
  };

  getReservations = async () => {
    runInAction(() => {
      this.loading = true;
      this.filteredReservations = [];
    });
    try {
      const res = await ResFactory.getReserverations(this.selectedDate);
      if (res.error) {
        this.showError(res.error);
      } else {
        runInAction(() => {
          this.reservations = res.data || [];
          this.loading = false;
        });
        if (this.search.length > 0) {
          const filteredReservations = handleSearchFilter(
            [...this.reservations],
            this.search,
          );
          runInAction(() => {
            this.filteredReservations = filteredReservations;
          });
        }
      }
    } catch (e) {
      throw e;
    }
  };
}

export const resStore = new ResStore();
