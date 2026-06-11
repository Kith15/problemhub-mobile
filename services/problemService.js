import { categories, notifications, problems } from "../constants/mockData";

export async function getHomeData() {
  return { problems, categories, notifications };
}
