export default defineEventHandler(async () => {
  try {
    const res = await fetch("https://api.weather.gov/alerts/active?event=Hail");
    if (!res.ok) throw new Error("Failed to fetch NOAA data");

    const data = await res.json();
    return data;
  } catch (err: any) {
    return { error: err.message || "Error fetching NOAA data" };
  }
});
