import { useQuery } from "@tanstack/react-query";

const API_KEY = "fb1ccf1a06ccf2042c514d4fe79bbadb"; 

const fetchWeather = async (city) => {
  const res = await fetch(
    `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${API_KEY}&units=metric`
  );
  if (!res.ok) throw new Error("City not found");
  return res.json();
};

export const useWeather = (city) => {
  return useQuery({
    queryKey: ["weather", city],
    queryFn: () => fetchWeather(city),
    enabled: !!city, 
  });
};
