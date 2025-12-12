const calculateDistance = (pincode1, pincode2) => {
  const diff = Math.abs(parseInt(pincode1) - parseInt(pincode2));
  return diff * 5;
};

const recommendSellers = (sellers, customerPincode, productRequirements) => {
  const scoredSellers = sellers.map(seller => {
    const distance = calculateDistance(customerPincode, seller.pincode);
    const proximityScore = Math.max(0, 100 - distance);
    const availabilityScore = seller.isVerified ? 100 : 50;
    const ratingScore = (seller.rating / 5) * 100;
    
    const totalScore = (proximityScore * 0.4) + (availabilityScore * 0.3) + (ratingScore * 0.3);
    
    return {
      ...seller.toJSON(),
      score: totalScore,
      estimatedDistance: distance
    };
  });
  
  return scoredSellers.sort((a, b) => b.score - a.score);
};

const optimizeDeliveryRoute = (orders, startLocation) => {
  if (!orders || orders.length === 0) return [];
  
  const unvisited = [...orders];
  const route = [];
  let currentLocation = startLocation;
  
  while (unvisited.length > 0) {
    let nearestIndex = 0;
    let nearestDistance = Infinity;
    
    unvisited.forEach((order, index) => {
      const distance = calculateDistance(currentLocation, order.deliveryPincode || '000000');
      if (distance < nearestDistance) {
        nearestDistance = distance;
        nearestIndex = index;
      }
    });
    
    const nextOrder = unvisited.splice(nearestIndex, 1)[0];
    route.push({
      ...nextOrder,
      sequence: route.length + 1,
      estimatedTime: (route.length * 15) + 30
    });
    
    currentLocation = nextOrder.deliveryPincode || '000000';
  }
  
  return route;
};

const categorizeComplaint = (description) => {
  const keywords = {
    damaged: ['broken', 'damaged', 'crack', 'torn', 'defective', 'spoiled'],
    late: ['late', 'delay', 'slow', 'waiting', 'overdue', 'time'],
    wrong_item: ['wrong', 'different', 'incorrect', 'mistake', 'not what', 'mismatch']
  };
  
  const text = description.toLowerCase();
  const scores = {};
  
  for (const [category, words] of Object.entries(keywords)) {
    scores[category] = words.filter(word => text.includes(word)).length;
  }
  
  const maxScore = Math.max(...Object.values(scores));
  if (maxScore === 0) return { category: 'others', confidence: 1.0 };
  
  const category = Object.keys(scores).find(key => scores[key] === maxScore);
  const confidence = maxScore / keywords[category].length;
  
  return { category, confidence };
};

module.exports = {
  recommendSellers,
  optimizeDeliveryRoute,
  categorizeComplaint,
  calculateDistance
};