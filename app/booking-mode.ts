// Portfolio deployments are demos unless live booking is explicitly enabled.
export const isBookingDemo = process.env.BARBER_ENABLE_LIVE_BOOKING !== "true";
