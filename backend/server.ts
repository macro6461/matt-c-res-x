import cors from "cors";
import express, { Request, Response } from "express";

import * as data from "./data.json";

const app = express();
const PORT = 3000;

app.use(cors());
app.use(express.json());

app.get("/reservations", (req: Request, res: Response) => {
  const date = req.query.date;
  let filteredReservations = data.reservations;

  if (date) {
    const dateRegex = /^\d{4}-\d{2}-\d{2}$/;

    if (typeof date !== "string" || !dateRegex.test(date)) {
      return res.status(400).json({
        error: "Invalid date format. Please use YYYY-MM-DD.",
      });
    }

    const parsedDate = new Date(date);
    if (isNaN(parsedDate.getTime())) {
      return res.status(400).json({
        error: "The provided string is not a valid calendar date.",
      });
    }

    filteredReservations = filteredReservations.filter(
      (reservation) => reservation.date === date,
    );
  }

  res.json({ ...filteredReservations });
});

app.listen(PORT, "0.0.0.0", () => {
  console.log(`🚀 Server running on http://localhost:${PORT}`);
});
