import axios from "axios";
import { IConnectionMode } from "../types/forms.types";

export const getItems = async (
  {
    name,
    url,
    connectionMode,
  }: {
    name: string;
    url?: string;
    connectionMode?: IConnectionMode;
    specific?: any;
  },
  specific?: any,
): Promise<any> => {
  try {
    if (specific) {
      const data = await specific(url);
      return data;
    }
    const { data } = await axios.get(
      `${import.meta.env.ENV_SERVER_URL}/gw/${url}`,
    );
    return data;
  } catch (error: any) {
    console.error("Error obteniendo los datos de ", name, error);
    return [];
  }
};
