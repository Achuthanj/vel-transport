const generateBookingNo = () => {
  const random = Math.floor(1000 + Math.random() * 9000);
  return `VEL-${random}`;
};

module.exports = generateBookingNo;