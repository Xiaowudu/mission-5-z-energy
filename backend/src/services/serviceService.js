import Service from "../models/Service.js";

export const getServices = async () => {
  const services = await Service.find().lean();
  return services;
};
