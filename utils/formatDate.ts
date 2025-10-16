interface DateInterface {
  day: number;
  month: number;
  year: number;
}

export const formatDate = (date: string | Date | undefined | null): string => {
  if (!date) return "—";

  const parsedDate = new Date(date);
  if (isNaN(parsedDate.getTime())) return "Invalid Date";

  const options: Intl.DateTimeFormatOptions = {
    day: "2-digit",
    month: "short",
    year: "numeric",
  };

  const formatter = new Intl.DateTimeFormat("en-GB", options);
  return formatter.format(parsedDate);
};

export const formatDateString = (date: Date) => {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1);
  const day = String(date.getDate()).padStart(2, "0");

  return `${year}-${month}-${day}`;
};

export const formatEntryDate = (date: DateInterface): string => {
  const day = String(date.day).padStart(2, "0"); // ensures 2-digit day
  const monthNames = [
    "January",
    "February",
    "March",
    "April",
    "May",
    "June",
    "July",
    "August",
    "September",
    "October",
    "November",
    "December",
  ];
  const month = monthNames[date.month - 1]; // month is 1-indexed
  return `${day} ${month} ${date.year}`;
};

export const formatDateToSecond = (
  date: string | Date | undefined | null
): string => {
  if (!date) return "—";

  const parsedDate = new Date(date);
  if (isNaN(parsedDate.getTime())) return "Invalid Date";

  const options: Intl.DateTimeFormatOptions = {
    day: "2-digit",
    month: "short",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
    second: "2-digit",
    hour12: true, // 12-hour format
  };

  const formatter = new Intl.DateTimeFormat("en-GB", options);
  return formatter.format(parsedDate);
};
