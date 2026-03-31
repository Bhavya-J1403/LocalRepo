// import Bookings from '../models/Booking.js';

// const CARBON_SAVED_PER_KWH = 0.2;
// const CO2_PER_LITER_PETROL = 2.31;
// const PETROL_PRICE = 100;
// const CO2_PER_TREE = 21;

// const getBadge = (carbonSaved)=>{
//     if (carbonSaved >= 500) return { name: "Earth Champion", icon: "🏆" };
//   if (carbonSaved >= 200) return { name: "Climate Hero", icon: "🌍" };
//   if (carbonSaved >= 50) return { name: "Green Driver", icon: "🌳" };
//   if (carbonSaved >= 10) return { name: "Eco Starter", icon: "🍃" };
//   return { name: "Beginner", icon: "🌱" };
// };
// //Progress logic
// const getProgress = (carbonSaved)=>{
//     const levels = [10,50,200,500];
//     const nextLevel = levels.find(level => carbonSaved < level) || null;

//     if(!nextLevel) return {nextLevel:null, progress:100};
//     return{
//         nextLevel,
//         progress: Math.round((carbonSaved / nextLevel) * 100)
//     }
// };

// export const getCarbonDashboard = async (req, res) => {
//   try {
//     const userId = req.userId;

//     const bookings = await Bookings.find({ user: userId,
//         paymentStatus: "paid"
//     });
//     const bookingsCount = bookings.length;
//     let totalEnergy =0;
//     bookings.forEach(booking => {
//         totalEnergy += (booking.duration / 60) * booking.station.power;
//     });
//      const totalSaved = totalEnergy * CARBON_SAVED_PER_KWH;
//     const petrolSaved = totalSaved / CO2_PER_LITRE_PETROL;
//     const moneySaved = petrolSaved * PETROL_PRICE;
//     const treesEquivalent = totalSaved / CO2_PER_TREE;

//     const badge = getBadge(totalSaved);
//     const { nextLevel, progress } = getProgress(totalSaved);

//     res.json({
//       totalEnergy: totalEnergy.toFixed(2),
//       totalSaved: totalSaved.toFixed(2),
//       petrolSaved: petrolSaved.toFixed(2),
//       moneySaved: moneySaved.toFixed(0),
//       treesEquivalent: treesEquivalent.toFixed(1),
//       bookingsCount,
//       badge,
//       nextLevel,
//       progress
//     });
//      } catch (error) {
//     console.error("Carbon Dashboard Error:", error);
//     res.status(500).json({ message: "Failed to load carbon data" });
//   }
// };