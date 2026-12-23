import { handleError } from "../response/error";
import { get } from "../client";

const URL =
  "https://s3-ap-southeast-1.amazonaws.com/he-public-data/db12a41f8.json";

export const getStocks = async () => {
  try {
    const response = await get(URL, {
      headers: {
        "Content-Type": "application/json",
      },
    });

    if (!response.ok) {
      const message = handleError(response.status);

      throw new Error(message);
    }

    const result = await response.json();

    return result;
  } catch (error) {
    throw new Error(error.message);
  }
};
