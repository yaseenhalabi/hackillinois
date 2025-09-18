import { useQuery } from "@tanstack/react-query";
import axios from "axios";
import { Event } from "./types";

const getEvents = async (): Promise<Event[]> => {
  const response = await axios.get("https://adonix.hackillinois.org/event/");
  return response.data.events;
};

export const useEvents = () => {
  const { data, isLoading, error, refetch } = useQuery({
    queryKey: ["events"],
    queryFn: getEvents,
    staleTime: Infinity,
  });

  const eventData: Event[] | undefined = data;

  return { eventData, isLoading, error, refetch };
};
