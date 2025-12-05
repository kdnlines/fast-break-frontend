export const formatDate = (date: string) => {
    if (!date) return "";
    const [year, month, day] = date.split("-").map(Number);

    const months = [
      "Jan",
      "Feb",
      "Mar",
      "Apr",
      "May",
      "Jun",
      "Jul",
      "Aug",
      "Sep",
      "Oct",
      "Nov",
      "Dec",
    ];

    const getDaySuffix = (d: number) => {
      if (d % 10 === 1 && d !== 11) return "st";
      if (d % 10 === 2 && d !== 12) return "nd";
      if (d % 10 === 3 && d !== 13) return "rd";
      return "th";
    };

    const suffix = getDaySuffix(day);
    const monthName = months[month - 1];

    return `${monthName} ${day}${suffix}, ${year}`;
  };